const Service = require("../models/Service");
const RecurringServiceConfig = require("../models/RecurringServiceConfig");
const RecurringDeliverableTemplate = require("../models/RecurringDeliverableTemplate");
const RecurringServiceWallet = require("../models/RecurringServiceWallet");
const BillingCycle = require("../models/BillingCycle");
const BillingCycleInvoice = require("../models/BillingCycleInvoice");
const BillingCycleDeliverable = require("../models/BillingCycleDeliverable");
const BillingCycleFreelancerDue = require("../models/BillingCycleFreelancerDue");
const { syncRecurringServiceFinancials } = require("./financialMetrics");

const groupKey = (service) =>
  `${service.clientId || "none"}|${service.category || "none"}|${service.brandId || "none"}`;

/**
 * Keeps one recurring Service per client+category(+brand). Extra monthly/duplicate
 * service rows are collapsed into the keeper and removed so deploy cleans the list.
 */
async function ensureDuplicateRecurringCollapsed() {
  const recurring = await Service.find({ billingModel: "recurring" })
    .select("_id clientId category brandId createdAt")
    .lean();

  const groups = new Map();
  for (const service of recurring) {
    const key = groupKey(service);
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push(service);
  }

  let collapsedGroups = 0;
  let removedServices = 0;

  for (const [, members] of groups) {
    if (members.length < 2) continue;

    const scored = await Promise.all(
      members.map(async (service) => {
        const [cycleCount, hasConfig] = await Promise.all([
          BillingCycle.countDocuments({ serviceId: service._id }),
          RecurringServiceConfig.exists({ serviceId: service._id }),
        ]);
        return {
          service,
          cycleCount,
          hasConfig: Boolean(hasConfig),
          createdAt: new Date(service.createdAt || 0).getTime(),
        };
      })
    );

    scored.sort((a, b) => {
      if (a.hasConfig !== b.hasConfig) return a.hasConfig ? -1 : 1;
      if (b.cycleCount !== a.cycleCount) return b.cycleCount - a.cycleCount;
      return a.createdAt - b.createdAt;
    });

    const keeper = scored[0].service;
    const losers = scored.slice(1).map((row) => row.service);
    collapsedGroups += 1;

    for (const loser of losers) {
      const loserId = loser._id;
      const keeperId = keeper._id;

      await Promise.all([
        BillingCycle.updateMany({ serviceId: loserId }, { $set: { serviceId: keeperId } }),
        BillingCycleInvoice.updateMany({ serviceId: loserId }, { $set: { serviceId: keeperId } }),
        BillingCycleDeliverable.updateMany(
          { serviceId: loserId },
          { $set: { serviceId: keeperId } }
        ),
        BillingCycleFreelancerDue.updateMany(
          { serviceId: loserId },
          { $set: { serviceId: keeperId } }
        ),
        RecurringDeliverableTemplate.updateMany(
          { serviceId: loserId },
          { $set: { serviceId: keeperId } }
        ),
      ]);

      const keeperConfig = await RecurringServiceConfig.findOne({ serviceId: keeperId });
      if (!keeperConfig) {
        await RecurringServiceConfig.updateMany(
          { serviceId: loserId },
          { $set: { serviceId: keeperId } }
        );
      } else {
        await RecurringServiceConfig.deleteMany({ serviceId: loserId });
      }

      const keeperWallet = await RecurringServiceWallet.findOne({ serviceId: keeperId });
      const loserWallet = await RecurringServiceWallet.findOne({ serviceId: loserId });
      if (loserWallet) {
        if (!keeperWallet) {
          loserWallet.serviceId = keeperId;
          await loserWallet.save();
        } else {
          const loserBalance = Number(loserWallet.balance) || 0;
          if (loserBalance > 0) {
            keeperWallet.balance =
              Math.round((Number(keeperWallet.balance || 0) + loserBalance) * 100) / 100;
            await keeperWallet.save();
          }
          await RecurringServiceWallet.deleteOne({ _id: loserWallet._id });
        }
      }

      await Service.findByIdAndDelete(loserId);
      removedServices += 1;
    }

    try {
      await syncRecurringServiceFinancials(keeper._id);
    } catch (err) {
      console.error(
        `[recurring-collapse] Financial sync failed for ${keeper._id}:`,
        err.message
      );
    }
  }

  return { collapsedGroups, removedServices };
}

module.exports = ensureDuplicateRecurringCollapsed;

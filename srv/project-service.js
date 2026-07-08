const cds = require('@sap/cds');

module.exports = cds.service.impl(async function () {


const {
    Allocations,
    Resources,
    ProjectCosts,
    Extensions,
    RiskAlerts,
    AIInsights,
    KPIMetrics
} = this.entities;

this.before(['CREATE', 'UPDATE'], Allocations, async (req) => {

    if (
        req.data.resource_ID &&
        req.data.workingDays &&
        req.data.allocationPct
    ) {

        const resource = await SELECT.one
            .from(Resources)
            .where({ ID: req.data.resource_ID });

        if (resource) {

            req.data.weeklyCost =
                (resource.dailyCost || 0) *
                (req.data.workingDays || 0) *
                ((req.data.allocationPct || 0) / 100);

        }
    }
});

this.before(['CREATE', 'UPDATE'], ProjectCosts, async (req) => {

    const revenue = Number(req.data.revenue || 0);
    const actualCost = Number(req.data.actualCost || 0);
    const forecastCost = Number(req.data.forecastCost || 0);

    req.data.profit = revenue - actualCost;

    if (revenue > 0) {

        req.data.marginPct =
            ((revenue - actualCost) / revenue) * 100;

    }

    if (forecastCost > revenue) {

        req.data._budgetRisk = true;

    }

});

this.after(['CREATE', 'UPDATE'], Extensions, async (data) => {

    const loss =
        Number(data.additionalCost || 0) -
        Number(data.additionalRevenue || 0);

    if (loss > 0) {

        await INSERT.into(RiskAlerts).entries({
            ID: cds.utils.uuid(),
            project_ID: data.project_ID,
            alertType: 'Loss Risk',
            severity: 'High',
            message: `Extension causing loss of ${loss}`,
            createdOn: new Date()
                .toISOString()
                .split('T')[0]
        });

        await INSERT.into(AIInsights).entries({
            ID: cds.utils.uuid(),
            project_ID: data.project_ID,
            insightType: 'Extension Risk',
            recommendation:
                'Raise CR immediately or reduce team size',
            estimatedSavings: loss
        });

    }

});

this.after(['CREATE', 'UPDATE'], ProjectCosts, async (data) => {

    if (data.marginPct < 20) {

        await INSERT.into(AIInsights).entries({
            ID: cds.utils.uuid(),
            project_ID: data.project_ID,
            insightType: 'Low Margin',
            recommendation:
                'Reduce allocation or raise CR value',
            estimatedSavings: 50000
        });

    }

    if (
        Number(data.forecastCost || 0) >
        Number(data.revenue || 0)
    ) {

        await INSERT.into(RiskAlerts).entries({
            ID: cds.utils.uuid(),
            project_ID: data.project_ID,
            alertType: 'Budget Overrun',
            severity: 'Critical',
            message:
                'Forecast cost exceeds project revenue',
            createdOn: new Date()
                .toISOString()
                .split('T')[0]
        });

        await INSERT.into(AIInsights).entries({
            ID: cds.utils.uuid(),
            project_ID: data.project_ID,
            insightType: 'Budget Forecast',
            recommendation:
                'Project may exceed budget. Review allocations and raise CR.',
            estimatedSavings: 100000
        });

    }

});

this.after(['CREATE', 'UPDATE'], KPIMetrics, async (data) => {

    if (
        Number(data.resourceUtilizationPct || 0) > 100
    ) {

        await INSERT.into(RiskAlerts).entries({
            ID: cds.utils.uuid(),
            project_ID: data.project_ID,
            alertType: 'Over Utilization',
            severity: 'Medium',
            message:
                'Resource utilization exceeds 100%',
            createdOn: new Date()
                .toISOString()
                .split('T')[0]
        });

    }

});


});

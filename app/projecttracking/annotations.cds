using ProjectService as service from '../../srv/project-service';

annotate service.Projects with @(
UI.HeaderInfo : {
TypeName : 'Project',
TypeNamePlural : 'Projects',
Title : {
$Type : 'UI.DataField',
Value : projectName
}
},


UI.FieldGroup #GeneralInfo : {
    $Type : 'UI.FieldGroupType',
    Data : [
        { $Type : 'UI.DataField', Label : 'Project Name', Value : projectName },
        { $Type : 'UI.DataField', Label : 'Client Name', Value : clientName },
        { $Type : 'UI.DataField', Label : 'Start Date', Value : startDate },
        { $Type : 'UI.DataField', Label : 'End Date', Value : endDate },
        { $Type : 'UI.DataField', Label : 'Budget', Value : budget },
        { $Type : 'UI.DataField', Label : 'Billing Type', Value : billingType },
        { $Type : 'UI.DataField', Label : 'Currency', Value : currency },
        { $Type : 'UI.DataField', Label : 'Planned Margin', Value : plannedMargin }
    ]
},

UI.Facets : [

    {
        $Type : 'UI.ReferenceFacet',
        ID : 'GeneralInformation',
        Label : 'General Information',
        Target : '@UI.FieldGroup#GeneralInfo'
    },

    {
        $Type : 'UI.ReferenceFacet',
        ID : 'ProjectCosts',
        Label : 'Project Costs',
        Target : 'projectCosts/@UI.LineItem'
    },

    {
        $Type : 'UI.ReferenceFacet',
        ID : 'KPIMetrics',
        Label : 'KPI Metrics',
        Target : 'kpiMetrics/@UI.LineItem'
    },

    {
        $Type : 'UI.ReferenceFacet',
        ID : 'RiskAlerts',
        Label : 'Risk Alerts',
        Target : 'riskAlerts/@UI.LineItem'
    },

    {
        $Type : 'UI.ReferenceFacet',
        ID : 'AIInsights',
        Label : 'AI Insights',
        Target : 'aiInsights/@UI.LineItem'
    },

    {
        $Type : 'UI.ReferenceFacet',
        ID : 'Allocations',
        Label : 'Allocations',
        Target : 'allocations/@UI.LineItem'
    },

    {
        $Type : 'UI.ReferenceFacet',
        ID : 'Timesheets',
        Label : 'Timesheets',
        Target : 'timesheets/@UI.LineItem'
    },

    {
        $Type : 'UI.ReferenceFacet',
        ID : 'ChangeRequests',
        Label : 'Change Requests',
        Target : 'changeRequests/@UI.LineItem'
    },

    {
        $Type : 'UI.ReferenceFacet',
        ID : 'Extensions',
        Label : 'Extensions',
        Target : 'extensions/@UI.LineItem'
    }
],

UI.LineItem : [
    { $Type : 'UI.DataField', Label : 'Project Name', Value : projectName },
    { $Type : 'UI.DataField', Label : 'Client Name', Value : clientName },
    { $Type : 'UI.DataField', Label : 'Budget', Value : budget },
    { $Type : 'UI.DataField', Label : 'Billing Type', Value : billingType },
    { $Type : 'UI.DataField', Label : 'Currency', Value : currency },
    { $Type : 'UI.DataField', Label : 'Planned Margin', Value : plannedMargin }
]


);

annotate service.Resources with @(
UI.HeaderInfo : {
TypeName : 'Resource',
TypeNamePlural : 'Resources',
Title : {
$Type : 'UI.DataField',
Value : name
}
},


UI.LineItem : [
    { $Type : 'UI.DataField', Label : 'Resource Name', Value : name },
    { $Type : 'UI.DataField', Label : 'Role', Value : role },
    { $Type : 'UI.DataField', Label : 'Department', Value : department },
    { $Type : 'UI.DataField', Label : 'Daily Cost', Value : dailyCost },
    { $Type : 'UI.DataField', Label : 'Billing Rate', Value : billingRate }
]


);

annotate service.Allocations with @(
UI.HeaderInfo : {
TypeName : 'Allocation',
TypeNamePlural : 'Allocations'
},


UI.LineItem : [
    { $Type : 'UI.DataField', Label : 'Allocation %', Value : allocationPct },
    { $Type : 'UI.DataField', Label : 'Week Start Date', Value : weekStartDate },
    { $Type : 'UI.DataField', Label : 'Working Days', Value : workingDays },
    { $Type : 'UI.DataField', Label : 'Weekly Cost', Value : weeklyCost }
]


);

annotate service.Timesheets with @(
UI.HeaderInfo : {
TypeName : 'Timesheet',
TypeNamePlural : 'Timesheets'
},


UI.LineItem : [
    { $Type : 'UI.DataField', Label : 'Work Date', Value : workDate },
    { $Type : 'UI.DataField', Label : 'Hours Worked', Value : hoursWorked }
]


);

annotate service.ChangeRequests with @(
UI.HeaderInfo : {
TypeName : 'Change Request',
TypeNamePlural : 'Change Requests'
},


UI.LineItem : [
    { $Type : 'UI.DataField', Label : 'Description', Value : description },
    { $Type : 'UI.DataField', Label : 'Impact Type', Value : impactType },
    { $Type : 'UI.DataField', Label : 'Additional Cost', Value : additionalCost },
    { $Type : 'UI.DataField', Label : 'Additional Days', Value : additionalDays },
    { $Type : 'UI.DataField', Label : 'Status', Value : status }
]


);

annotate service.Extensions with @(
UI.HeaderInfo : {
TypeName : 'Extension',
TypeNamePlural : 'Extensions'
},


UI.LineItem : [
    { $Type : 'UI.DataField', Label : 'Original End Date', Value : originalEndDate },
    { $Type : 'UI.DataField', Label : 'New End Date', Value : newEndDate },
    { $Type : 'UI.DataField', Label : 'Reason', Value : reason },
    { $Type : 'UI.DataField', Label : 'Additional Revenue', Value : additionalRevenue },
    { $Type : 'UI.DataField', Label : 'Additional Cost', Value : additionalCost }
]


);

annotate service.ProjectCosts with @(
UI.HeaderInfo : {
TypeName : 'Project Cost',
TypeNamePlural : 'Project Costs'
},


UI.LineItem : [
    { $Type : 'UI.DataField', Label : 'Planned Cost', Value : plannedCost },
    { $Type : 'UI.DataField', Label : 'Actual Cost', Value : actualCost },
    { $Type : 'UI.DataField', Label : 'Forecast Cost', Value : forecastCost },
    { $Type : 'UI.DataField', Label : 'Revenue', Value : revenue },
    { $Type : 'UI.DataField', Label : 'Profit', Value : profit },
    { $Type : 'UI.DataField', Label : 'Margin %', Value : marginPct },
    { $Type : 'UI.DataField', Label : 'Burn Rate', Value : burnRate }
]


);

annotate service.RiskAlerts with @(
    UI.HeaderInfo : {
        TypeName : 'Risk Alert',
        TypeNamePlural : 'Risk Alerts'
    },

    UI.LineItem : [
        { $Type : 'UI.DataField', Label : 'Alert Type', Value : alertType },
        { $Type : 'UI.DataField', Label : 'Severity', Value : severity },
        { $Type : 'UI.DataField', Label : 'Message', Value : message },
        { $Type : 'UI.DataField', Label : 'Created On', Value : createdOn }
    ]
);

annotate service.AIInsights with @(
    UI.HeaderInfo : {
        TypeName : 'AI Insight',
        TypeNamePlural : 'AI Insights'
    },

    UI.LineItem : [
        { $Type : 'UI.DataField', Label : 'Insight Type', Value : insightType },
        { $Type : 'UI.DataField', Label : 'Recommendation', Value : recommendation },
        { $Type : 'UI.DataField', Label : 'Estimated Savings', Value : estimatedSavings }
    ]
);

annotate service.KPIMetrics with @(
    UI.HeaderInfo : {
        TypeName : 'KPI Metric',
        TypeNamePlural : 'KPI Metrics'
    },

    UI.LineItem : [
        { $Type : 'UI.DataField', Label : 'Cost Variance %', Value : costVariancePct },
        { $Type : 'UI.DataField', Label : 'Schedule Variance %', Value : scheduleVariancePct },
        { $Type : 'UI.DataField', Label : 'Resource Utilization %', Value : resourceUtilizationPct },
        { $Type : 'UI.DataField', Label : 'Margin %', Value : marginPct },
        { $Type : 'UI.DataField', Label : 'Burn Rate', Value : burnRate }
    ]
);

annotate service.DashboardSummary with @(
    UI.HeaderInfo : {
        TypeName : 'Dashboard Summary',
        TypeNamePlural : 'Dashboard Summary'
    },

    UI.FieldGroup #Summary : {
        $Type : 'UI.FieldGroupType',
        Data : [
            { $Type : 'UI.DataField', Label : 'Total Budget', Value : totalBudget },
            { $Type : 'UI.DataField', Label : 'Total Actual Cost', Value : totalActualCost },
            { $Type : 'UI.DataField', Label : 'Total Forecast Cost', Value : totalForecastCost },
            { $Type : 'UI.DataField', Label : 'Total Revenue', Value : totalRevenue },
            { $Type : 'UI.DataField', Label : 'Total Profit', Value : totalProfit },
            { $Type : 'UI.DataField', Label : 'Total Projects', Value : totalProjects },
            { $Type : 'UI.DataField', Label : 'Risk Projects', Value : riskProjects }
        ]
    },

    UI.Facets : [
        {
            $Type : 'UI.ReferenceFacet',
            ID : 'Summary',
            Label : 'Executive Dashboard',
            Target : '@UI.FieldGroup#Summary'
        }
    ],

    UI.LineItem : [
        { $Type : 'UI.DataField', Label : 'Budget', Value : totalBudget },
        { $Type : 'UI.DataField', Label : 'Actual Cost', Value : totalActualCost },
        { $Type : 'UI.DataField', Label : 'Forecast Cost', Value : totalForecastCost },
        { $Type : 'UI.DataField', Label : 'Revenue', Value : totalRevenue },
        { $Type : 'UI.DataField', Label : 'Profit', Value : totalProfit },
        { $Type : 'UI.DataField', Label : 'Risk Projects', Value : riskProjects }
    ]
);

annotate service.ExecutiveDashboard with @(
    UI.HeaderInfo : {
        TypeName : 'Executive Dashboard',
        TypeNamePlural : 'Executive Dashboard'
    },

    UI.LineItem : [
        { $Type : 'UI.DataField', Label : 'Top Project', Value : topProject },
        { $Type : 'UI.DataField', Label : 'Loss Project', Value : lossProject },
        { $Type : 'UI.DataField', Label : 'Average Margin', Value : avgMargin },
        { $Type : 'UI.DataField', Label : 'Risk Projects', Value : riskProjects },
        { $Type : 'UI.DataField', Label : 'Revenue', Value : totalRevenue },
        { $Type : 'UI.DataField', Label : 'Profit', Value : totalProfit }
    ]
);

annotate service.ScenarioSimulation with @(
    UI.HeaderInfo : {
        TypeName : 'Scenario Simulation',
        TypeNamePlural : 'Scenario Simulations'
    },

    UI.LineItem : [
        { $Type : 'UI.DataField', Label : 'Current Cost', Value : currentCost },
        { $Type : 'UI.DataField', Label : 'Optimized Cost', Value : optimizedCost },
        { $Type : 'UI.DataField', Label : 'Savings', Value : savings },
        { $Type : 'UI.DataField', Label : 'Recommendation', Value : recommendation }
    ]
);

annotate service.ResourceInsights with @(
    UI.HeaderInfo : {
        TypeName : 'Resource Insight',
        TypeNamePlural : 'Resource Insights'
    },

    UI.LineItem : [
        { $Type : 'UI.DataField', Label : 'Resource', Value : resourceName },
        { $Type : 'UI.DataField', Label : 'Role', Value : role },
        { $Type : 'UI.DataField', Label : 'Daily Cost', Value : dailyCost },
        { $Type : 'UI.DataField', Label : 'Rank', Value : insightRank }
    ]
);

annotate service.WeeklyCostReport with @(
    UI.HeaderInfo : {
        TypeName : 'Weekly Cost Report',
        TypeNamePlural : 'Weekly Cost Reports'
    },

    UI.LineItem : [
        { $Type : 'UI.DataField', Label : 'Project', Value : projectName },
        { $Type : 'UI.DataField', Label : 'Week Start', Value : weekStartDate },
        { $Type : 'UI.DataField', Label : 'Total Cost', Value : totalCost }
    ]
);


annotate service.ResourceUtilizationReport with @(
UI.HeaderInfo : {
TypeName : 'Resource Utilization Report',
TypeNamePlural : 'Resource Utilization Reports'
},


UI.LineItem : [
    { $Type : 'UI.DataField', Label : 'Resource Name', Value : resourceName },
    { $Type : 'UI.DataField', Label : 'Role', Value : role },
    { $Type : 'UI.DataField', Label : 'Utilization %', Value : utilizationPct }
]


);

annotate service.CRImpactReport with @(
UI.HeaderInfo : {
TypeName : 'CR Impact Report',
TypeNamePlural : 'CR Impact Reports'
},


UI.LineItem : [
    { $Type : 'UI.DataField', Label : 'Project Name', Value : projectName },
    { $Type : 'UI.DataField', Label : 'CR Count', Value : changeRequestCount },
    { $Type : 'UI.DataField', Label : 'Additional Cost', Value : additionalCost },
    { $Type : 'UI.DataField', Label : 'Additional Days', Value : additionalDays }
]


);

annotate service.ProfitabilityReport with @(
UI.HeaderInfo : {
TypeName : 'Profitability Report',
TypeNamePlural : 'Profitability Reports'
},


UI.LineItem : [
    { $Type : 'UI.DataField', Label : 'Project Name', Value : projectName },
    { $Type : 'UI.DataField', Label : 'Revenue', Value : revenue },
    { $Type : 'UI.DataField', Label : 'Cost', Value : cost },
    { $Type : 'UI.DataField', Label : 'Profit', Value : profit },
    { $Type : 'UI.DataField', Label : 'Margin %', Value : marginPct }
]


);

annotate service.LossAnalysisReport with @(
UI.HeaderInfo : {
TypeName : 'Loss Analysis Report',
TypeNamePlural : 'Loss Analysis Reports'
},


UI.LineItem : [
    { $Type : 'UI.DataField', Label : 'Project Name', Value : projectName },
    { $Type : 'UI.DataField', Label : 'Extension Loss', Value : extensionLoss },
    { $Type : 'UI.DataField', Label : 'Risk Level', Value : riskLevel }
]


);

annotate service.ExecutiveDashboard with @(
UI.SelectionFields : [
topProject,
lossProject
]
);

annotate service.DashboardSummary with @(
UI.SelectionFields : [
totalProjects,
riskProjects
]
);

annotate service.BudgetForecast with @(
    UI.HeaderInfo : {
        TypeName : 'Budget Forecast',
        TypeNamePlural : 'Budget Forecasts'
    },

    UI.LineItem : [
        { $Type : 'UI.DataField', Label : 'Project', Value : projectName },
        { $Type : 'UI.DataField', Label : 'Current Cost', Value : currentCost },
        { $Type : 'UI.DataField', Label : 'Forecast Cost', Value : forecastCost },
        { $Type : 'UI.DataField', Label : 'Budget', Value : budget },
        { $Type : 'UI.DataField', Label : 'Risk Status', Value : riskStatus },
        { $Type : 'UI.DataField', Label : 'Recommendation', Value : recommendation }
    ]
);


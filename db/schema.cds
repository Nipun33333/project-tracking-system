namespace project.tracking;

entity Projects {
key ID              : UUID;
projectName         : String(100);
clientName          : String(100);
startDate           : Date;
endDate             : Date;
budget              : Decimal(15,2);
billingType         : String(30);
currency            : String(10);
plannedMargin       : Decimal(5,2);

allocations         : Composition of many Allocations
                        on allocations.project = $self;

timesheets          : Composition of many Timesheets
                        on timesheets.project = $self;

changeRequests      : Composition of many ChangeRequests
                        on changeRequests.project = $self;

extensions          : Composition of many Extensions
                        on extensions.project = $self;

projectCosts        : Composition of many ProjectCosts
                        on projectCosts.project = $self;

riskAlerts          : Composition of many RiskAlerts
                        on riskAlerts.project = $self;

aiInsights          : Composition of many AIInsights
                        on aiInsights.project = $self;

kpiMetrics          : Composition of many KPIMetrics
                        on kpiMetrics.project = $self;


}

entity Resources {
key ID              : UUID;
name                : String(100);
role                : String(50);
dailyCost           : Decimal(10,2);
billingRate         : Decimal(10,2);
department          : String(50);
}

entity Allocations {
key ID              : UUID;
project             : Association to Projects;
resource            : Association to Resources;
allocationPct       : Integer;
weekStartDate       : Date;
workingDays         : Integer;
weeklyCost          : Decimal(15,2);
}

entity Timesheets {
key ID              : UUID;
project             : Association to Projects;
resource            : Association to Resources;
workDate            : Date;
hoursWorked         : Decimal(5,2);
}

entity ChangeRequests {
key ID              : UUID;
project             : Association to Projects;
description         : String(500);
impactType          : String(20);
additionalCost      : Decimal(15,2);
additionalDays      : Integer;
status              : String(20);
}

entity Extensions {
key ID              : UUID;
project             : Association to Projects;
originalEndDate     : Date;
newEndDate          : Date;
reason              : String(200);
additionalRevenue   : Decimal(15,2);
additionalCost      : Decimal(15,2);
}

entity ProjectCosts {
key ID              : UUID;
project             : Association to Projects;
plannedCost         : Decimal(15,2);
actualCost          : Decimal(15,2);
forecastCost        : Decimal(15,2);
revenue             : Decimal(15,2);
profit              : Decimal(15,2);
marginPct           : Decimal(5,2);
burnRate            : Decimal(15,2);
}

entity RiskAlerts {
key ID              : UUID;
project             : Association to Projects;
alertType           : String(50);
severity            : String(20);
message             : String(500);
createdOn           : Date;
}

entity AIInsights {
key ID              : UUID;
project             : Association to Projects;
insightType         : String(50);
recommendation      : String(1000);
estimatedSavings    : Decimal(15,2);
}

entity KPIMetrics {
key ID                  : UUID;
project                 : Association to Projects;
costVariancePct         : Decimal(5,2);
scheduleVariancePct     : Decimal(5,2);
resourceUtilizationPct  : Decimal(5,2);
marginPct               : Decimal(5,2);
burnRate                : Decimal(15,2);
}

entity DashboardSummary {
    key ID              : UUID;
    projectName         : String(100);
    totalBudget         : Decimal(15,2);
    totalActualCost     : Decimal(15,2);
    totalForecastCost   : Decimal(15,2);
    totalRevenue        : Decimal(15,2);
    totalProfit         : Decimal(15,2);
    totalProjects       : Integer;
    riskProjects        : Integer;
}

entity ExecutiveDashboard {
key ID              : UUID;
topProject          : String(100);
lossProject         : String(100);
avgMargin           : Decimal(5,2);
riskProjects        : Integer;
totalRevenue        : Decimal(15,2);
totalProfit         : Decimal(15,2);
}

entity ScenarioSimulation {
key ID              : UUID;
project             : Association to Projects;
currentCost         : Decimal(15,2);
optimizedCost       : Decimal(15,2);
savings             : Decimal(15,2);
recommendation      : String(500);
}

entity ResourceInsights {
key ID              : UUID;
resourceName        : String(100);
role                : String(50);
dailyCost           : Decimal(10,2);
insightRank         : Integer;
}

entity WeeklyCostReport {
key ID              : UUID;
projectName         : String(100);
weekStartDate       : Date;
totalCost           : Decimal(15,2);
}

entity ResourceUtilizationReport {
key ID              : UUID;
resourceName        : String(100);
role                : String(50);
utilizationPct      : Decimal(5,2);
}

entity CRImpactReport {
key ID                  : UUID;
projectName             : String(100);
changeRequestCount      : Integer;
additionalCost          : Decimal(15,2);
additionalDays          : Integer;
}

entity ProfitabilityReport {
key ID              : UUID;
projectName         : String(100);
revenue             : Decimal(15,2);
cost                : Decimal(15,2);
profit              : Decimal(15,2);
marginPct           : Decimal(5,2);
}

entity LossAnalysisReport {
key ID              : UUID;
projectName         : String(100);
extensionLoss       : Decimal(15,2);
riskLevel           : String(30);
}

entity BudgetForecast {
    key ID              : UUID;
    projectName         : String(100);
    currentCost         : Decimal(15,2);
    forecastCost        : Decimal(15,2);
    budget              : Decimal(15,2);
    riskStatus          : String(30);
    recommendation      : String(500);
}

entity TopCostlyResources {
    key ID          : UUID;
    project         : Association to Projects;
    resourceName    : String(100);
    role            : String(50);
    dailyCost       : Decimal(10,2);
    recommendation  : String(500);
}

entity CRSuggestions {
    key ID              : UUID;
    projectName         : String(100);
    suggestedCRAmount   : Decimal(15,2);
    reason              : String(500);
}
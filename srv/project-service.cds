using { project.tracking as db } from '../db/schema';

service ProjectService {


entity Projects as projection on db.Projects;

entity Resources as projection on db.Resources;

entity Allocations as projection on db.Allocations;

entity Timesheets as projection on db.Timesheets;

entity ChangeRequests as projection on db.ChangeRequests;

entity Extensions as projection on db.Extensions;

entity ProjectCosts as projection on db.ProjectCosts;

entity RiskAlerts as projection on db.RiskAlerts;

entity AIInsights as projection on db.AIInsights;

entity KPIMetrics as projection on db.KPIMetrics;

entity DashboardSummary as projection on db.DashboardSummary;

entity ExecutiveDashboard as projection on db.ExecutiveDashboard;

entity ScenarioSimulation as projection on db.ScenarioSimulation;

entity ResourceInsights as projection on db.ResourceInsights;

entity WeeklyCostReport as projection on db.WeeklyCostReport;

entity ResourceUtilizationReport as projection on db.ResourceUtilizationReport;

entity CRImpactReport as projection on db.CRImpactReport;

entity ProfitabilityReport as projection on db.ProfitabilityReport;

entity LossAnalysisReport as projection on db.LossAnalysisReport;

entity BudgetForecast as projection on db.BudgetForecast;

entity TopCostlyResources as projection on db.TopCostlyResources;

entity CRSuggestions as projection on db.CRSuggestions;


}

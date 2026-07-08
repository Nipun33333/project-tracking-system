sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/json/JSONModel",
    "sap/m/MessageToast",
    "sap/ui/core/Fragment"
], function (
    Controller,
    JSONModel,
    MessageToast,
    Fragment
) {
    "use strict";

    return Controller.extend("projecttracking.projecttracking.ext.dashboard.Dashboard", {

        onInit: async function () {
            await this.loadDashboardData();

            // Auto refresh every 30 seconds
            this._refreshInterval = setInterval(
                this.loadDashboardData.bind(this), 
                30000
            );

            // Load chart data
            const chartModel = new JSONModel();
            chartModel.loadData("model/chartData.json");
            this.getView().setModel(chartModel, "chart");
        },

        loadDashboardData: async function (selectedProject = "ALL") {
            try {
                const baseUrl = "/odata/v4/project";

                // Fetch all data in parallel
                const [summaryRes, forecastRes, resourceRes, crRes, execRes, 
                       scenarioRes, riskRes, aiRes] = await Promise.all([
                    fetch(`${baseUrl}/DashboardSummary`),
                    fetch(`${baseUrl}/BudgetForecast`),
                    fetch(`${baseUrl}/TopCostlyResources`),
                    fetch(`${baseUrl}/CRSuggestions`),
                    fetch(`${baseUrl}/ExecutiveDashboard`),
                    fetch(`${baseUrl}/ScenarioSimulation`),
                    fetch(`${baseUrl}/RiskAlerts`),
                    fetch(`${baseUrl}/AIInsights`)
                ]);

                const summaryData = await summaryRes.json();
                const forecastData = await forecastRes.json();
                const resourceData = await resourceRes.json();
                const crData = await crRes.json();
                const executiveData = await execRes.json();
                const scenarioData = await scenarioRes.json();
                const riskData = await riskRes.json();
                const aiData = await aiRes.json();

                let dashboardData = {};

if (summaryData.value && summaryData.value.length > 0) {

    dashboardData =
        summaryData.value.find(item => item.projectName === selectedProject);

    if (!dashboardData) {
        dashboardData =
            summaryData.value.find(item => item.projectName === "ALL");
    }

}

                // Default values
                dashboardData.totalProjects = dashboardData.totalProjects || 2;
                dashboardData.riskProjects = dashboardData.riskProjects || 1;
                dashboardData.forecastCost = dashboardData.totalForecastCost || 2500;

                // Attach other data
                dashboardData.forecasts = forecastData.value || [];
                if (selectedProject === "Project A") {

    dashboardData.resources =
        resourceData.value.filter(
            r => r.project_ID === "11111111-1111-1111-1111-111111111111"
        );

} else if (selectedProject === "Project B") {

    dashboardData.resources =
        resourceData.value.filter(
            r => r.project_ID === "22222222-2222-2222-2222-222222222222"
        );

} else {

    dashboardData.resources = resourceData.value;

}
                dashboardData.crSuggestions = crData.value || [];
                dashboardData.executive = executiveData.value && executiveData.value[0] ? executiveData.value[0] : {};
                if (selectedProject === "Project A") {

    dashboardData.scenario =
        scenarioData.value.find(
            s => s.project_ID === "11111111-1111-1111-1111-111111111111"
        ) || {};

} else if (selectedProject === "Project B") {

    dashboardData.scenario =
        scenarioData.value.find(
            s => s.project_ID === "22222222-2222-2222-2222-222222222222"
        ) || {};

} else {

    dashboardData.scenario = scenarioData.value[0] || {};

}
                if (selectedProject === "Project A") {

    dashboardData.riskAlerts =
        riskData.value.find(
            r => r.project_ID === "11111111-1111-1111-1111-111111111111"
        ) || {};

} else if (selectedProject === "Project B") {

    dashboardData.riskAlerts =
        riskData.value.find(
            r => r.project_ID === "22222222-2222-2222-2222-222222222222"
        ) || {};

} else {

    dashboardData.riskAlerts = riskData.value[0] || {};

}
                if (selectedProject === "Project A") {

    dashboardData.aiInsights =
        aiData.value.find(
            a => a.project_ID === "11111111-1111-1111-1111-111111111111"
        ) || {};

} else if (selectedProject === "Project B") {

    dashboardData.aiInsights =
        aiData.value.find(
            a => a.project_ID === "22222222-2222-2222-2222-222222222222"
        ) || {};

} else {

    dashboardData.aiInsights = aiData.value[0] || {};

}

                dashboardData.lastRefresh = "Last Refreshed: " + new Date().toLocaleString();
                dashboardData.alertCount = "🔔 Alerts (" + (riskData.value ? riskData.value.length : 0) + ")";

                const oModel = new JSONModel(dashboardData);
                this.getView().setModel(oModel, "dashboard");

                console.log("✅ Dashboard data loaded successfully");

            } catch (error) {
                console.error("❌ Dashboard Load Error:", error);
                MessageToast.show("Failed to load dashboard data. Please check console.");
            }
        },

        onExportExcel: function () {
            const data = this.getView().getModel("dashboard").getData();
            // ... (your existing export code - keeping it same)
            const rows = [
                ["Metric", "Value"],
                ["Total Budget", data.totalBudget],
                ["Actual Cost", data.totalActualCost],
                ["Revenue", data.totalRevenue],
                ["Profit", data.totalProfit],
                ["Total Projects", data.totalProjects],
                ["Risk Projects", data.riskProjects],
                ["Forecast Cost", data.forecastCost],
                ["Average Margin", data.executive?.avgMargin],
                ["Executive Revenue", data.executive?.totalRevenue],
                ["Executive Profit", data.executive?.totalProfit],
                ["Current Cost", data.scenario?.currentCost],
                ["Optimized Cost", data.scenario?.optimizedCost],
                ["Savings", data.scenario?.savings]
            ];

            let csvContent = "";
            rows.forEach(function (row) {
                csvContent += row.join(",") + "\n";
            });

            const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
            const link = document.createElement("a");
            const url = URL.createObjectURL(blob);
            link.href = url;
            link.download = "DashboardReport.csv";
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);

            MessageToast.show("Dashboard Report Downloaded");
        },

        onDownloadPDF: function () {
            // ... (your existing PDF code remains same)
            if (!window.jspdf) {
                MessageToast.show("jsPDF Library Not Loaded");
                return;
            }

            const { jsPDF } = window.jspdf;
            const doc = new jsPDF();
            const data = this.getView().getModel("dashboard").getData();

            doc.setFontSize(18);
            doc.text("Project Tracking Dashboard Report", 20, 20);
            doc.setFontSize(12);

            doc.text("Total Budget : " + (data.totalBudget || 0), 20, 40);
            doc.text("Actual Cost : " + (data.totalActualCost || 0), 20, 50);
            doc.text("Revenue : " + (data.totalRevenue || 0), 20, 60);
            doc.text("Profit : " + (data.totalProfit || 0), 20, 70);
            doc.text("Average Margin : " + (data.executive?.avgMargin || 0), 20, 80);
            doc.text("Scenario Savings : " + (data.scenario?.savings || 0), 20, 90);
            doc.text("Recommendation : " + (data.scenario?.recommendation || ""), 20, 100);

            doc.save("DashboardReport.pdf");
            MessageToast.show("PDF Report Downloaded");
        },

        onProjectChange: async function (oEvent) {

    const selectedProject = oEvent.getSource().getSelectedKey();

    try {

        await this.loadDashboardData(selectedProject);

        MessageToast.show(selectedProject + " Loaded");

    } catch (error) {

        console.error(error);

    }

},

        onToggleTheme: function () {
            // your existing code
        },

        onProjectSearch: function (oEvent) {
            // your existing code
        },

        onRefreshDashboard: async function () {
            try {
                await this.loadDashboardData("ALL");
                MessageToast.show("Dashboard Refreshed Successfully");
            } catch (error) {
                console.error(error);
                MessageToast.show("Refresh Failed");
            }
        },

        onExit: function () {
            if (this._refreshInterval) {
                clearInterval(this._refreshInterval);
            }
        },
        onOpenProjects: function () {

    this.getOwnerComponent()
        .getRouter()
        .navTo("ProjectsList");

},

onRevenueChart: function () {
    MessageToast.show("Revenue vs Cost");
},

onForecast: function () {
    MessageToast.show("Budget Forecast");
},

onAI: function () {
    MessageToast.show("AI Insights");
},

onRisk: function () {
    MessageToast.show("Risk Alerts");
},

onScenario: function () {
    MessageToast.show("Scenario Simulation");
},

onResources: function () {
    MessageToast.show("Top Resources");
},

onRevenueChart: async function () {

    if (!this._oRevenueDialog) {

        this._oRevenueDialog = await Fragment.load({
            id: this.getView().getId(),
            name: "projecttracking.projecttracking.ext.dashboard.fragments.RevenueDialog",
            controller: this
        });

        this.getView().addDependent(this._oRevenueDialog);
    }

    this._oRevenueDialog.open();
},

onCloseRevenueDialog: function () {

    this._oRevenueDialog.close();

},

onForecast: async function () {

    if (!this._oForecastDialog) {

        this._oForecastDialog = await Fragment.load({
            id: this.getView().getId(),
            name: "projecttracking.projecttracking.ext.dashboard.fragments.ForecastDialog",
            controller: this
        });

        this.getView().addDependent(this._oForecastDialog);
    }

    this._oForecastDialog.open();
},

onCloseForecastDialog: function () {

    this._oForecastDialog.close();

},

onAI: async function () {

    if (!this._oAIDialog) {

        this._oAIDialog = await Fragment.load({
            id: this.getView().getId(),
            name: "projecttracking.projecttracking.ext.dashboard.fragments.AIDialog",
            controller: this
        });

        this.getView().addDependent(this._oAIDialog);
    }

    this._oAIDialog.open();
},

onCloseAIDialog: function () {

    this._oAIDialog.close();

},

onRisk: async function () {

    if (!this._oRiskDialog) {

        this._oRiskDialog = await Fragment.load({
            id: this.getView().getId(),
            name: "projecttracking.projecttracking.ext.dashboard.fragments.RiskDialog",
            controller: this
        });

        this.getView().addDependent(this._oRiskDialog);
    }

    this._oRiskDialog.open();
},

onCloseRiskDialog: function () {

    this._oRiskDialog.close();

},

onScenario: async function () {

    if (!this._oScenarioDialog) {

        this._oScenarioDialog = await Fragment.load({
            id: this.getView().getId(),
            name: "projecttracking.projecttracking.ext.dashboard.fragments.ScenarioDialog",
            controller: this
        });

        this.getView().addDependent(this._oScenarioDialog);
    }

    this._oScenarioDialog.open();
},

onCloseScenarioDialog: function () {

    this._oScenarioDialog.close();

},

onResources: async function () {

    if (!this._oResourcesDialog) {

        this._oResourcesDialog = await Fragment.load({
            id: this.getView().getId(),
            name: "projecttracking.projecttracking.ext.dashboard.fragments.ResourcesDialog",
            controller: this
        });

        this.getView().addDependent(this._oResourcesDialog);
    }

    this._oResourcesDialog.open();
},

onCloseResourcesDialog: function () {

    this._oResourcesDialog.close();

},

    });
});
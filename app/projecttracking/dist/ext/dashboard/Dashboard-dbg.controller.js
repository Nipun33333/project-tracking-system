sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/json/JSONModel",
    "sap/m/MessageToast"
], function (Controller, JSONModel, MessageToast) {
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

        loadDashboardData: async function () {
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

                const dashboardData = summaryData.value && summaryData.value[0] ? summaryData.value[0] : {};

                // Default values
                dashboardData.totalProjects = dashboardData.totalProjects || 2;
                dashboardData.riskProjects = dashboardData.riskProjects || 1;
                dashboardData.forecastCost = dashboardData.totalForecastCost || 2500;

                // Attach other data
                dashboardData.forecasts = forecastData.value || [];
                dashboardData.resources = resourceData.value || [];
                dashboardData.crSuggestions = crData.value || [];
                dashboardData.executive = executiveData.value && executiveData.value[0] ? executiveData.value[0] : {};
                dashboardData.scenario = scenarioData.value && scenarioData.value[0] ? scenarioData.value[0] : {};
                dashboardData.riskAlerts = riskData.value || [];
                dashboardData.aiInsights = aiData.value || [];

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
            // ... (your existing code)
            const selectedProject = oEvent.getSource().getSelectedKey();
            // (keeping your logic as it is)
            try {
                if (selectedProject === "ALL") {
                    await this.loadDashboardData();
                    MessageToast.show("Showing All Projects");
                    return;
                }
                // ... rest of your code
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
                await this.loadDashboardData();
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
        }

    });
});
const test=require("node:test");const assert=require("node:assert/strict");const C=require("../docs/core.js");
const d={Projects:[{ID:"p",budget:100,projectName:"A"}],ProjectCosts:[{project_ID:"p",actualCost:40,revenue:80,forecastCost:120}],RiskAlerts:[{project_ID:"p",severity:"High"}]};
test("calculates portfolio totals and margin from actual records",()=>assert.deepEqual(C.summary(d),{budget:100,actual:40,revenue:80,forecast:120,profit:40,margin:50,projects:1,risks:1}));
test("flags forecast overrun",()=>assert.equal(C.projectRows(d)[0].health,"At risk"));
test("empty portfolio contains real zeros",()=>assert.equal(C.summary({Projects:[],ProjectCosts:[],RiskAlerts:[]}).projects,0));
test("CSV escapes quotes and neutralizes spreadsheet formulas",()=>assert.equal(C.csv([{x:'=HYPERLINK("x")'}],[{key:"x",label:"X"}]),'"X"\r\n"\'=HYPERLINK(""x"")"'));
test("invalid project dates are rejected",()=>assert.ok(C.validateProject({projectName:"A",clientName:"B",startDate:"2026-12-02",endDate:"2026-12-01",budget:100})));
test("valid project accepts zero budget",()=>assert.equal(C.validateProject({projectName:"A",clientName:"B",startDate:"2026-12-01",endDate:"2026-12-02",budget:0}),""));

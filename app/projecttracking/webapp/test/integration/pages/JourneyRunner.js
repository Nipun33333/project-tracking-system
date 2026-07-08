sap.ui.define([
    "sap/fe/test/JourneyRunner",
	"projecttracking/projecttracking/test/integration/pages/ProjectsList",
	"projecttracking/projecttracking/test/integration/pages/ProjectsObjectPage"
], function (JourneyRunner, ProjectsList, ProjectsObjectPage) {
    'use strict';

    var runner = new JourneyRunner({
        launchUrl: sap.ui.require.toUrl('projecttracking/projecttracking') + '/test/flp.html#app-preview',
        pages: {
			onTheProjectsList: ProjectsList,
			onTheProjectsObjectPage: ProjectsObjectPage
        },
        async: true
    });

    return runner;
});


sap.ui.define([
    "sap/ui/core/UIComponent",
    "sap/ui/model/json/JSONModel",
    "sap/ui/model/resource/ResourceModel"
], function (UIComponent, JSONModel, ResourceModel) {
    "use strict";
    return UIComponent.extend("sales.dashboard.Component", {
        metadata: {
            manifest: "json"
        },
        init: function () {
            UIComponent.prototype.init.apply(this, arguments);
            var oSalesData = {
                revenue: 150000,
                orders: 500,
                customers: 120,
                chartData: [
                    { category: "Jan", value: 20000 },
                    { category: "Feb", value: 25000 },
                    { category: "Mar", value: 28000 },
                    { category: "Apr", value: 35000 },
                    { category: "May", value: 40000 },
                    { category: "Jun", value: 42000 }
                ]
            };
            var oModel = new JSONModel(oSalesData);
            this.setModel(oModel, "sales");
        }
    });
});

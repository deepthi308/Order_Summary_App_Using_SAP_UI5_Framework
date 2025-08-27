sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/Filter",
    "sap/ui/model/FilterOperator",
    "sap/ui/model/FilterType",
    "sap/ui/model/json/JSONModel",
    "sap/m/BusyDialog"
], (Controller, Filter, FilterOperator, FilterType, JSONModel, BusyDialog) => {
    "use strict";

    return Controller.extend("com.mandeepology.zordersummary.controller.FirstView", {
        onInit: function () {

        },

        onListItemPress: function (oEvent) {
            let that = this;
            let orderId = oEvent.getParameter("listItem").getBindingContext().getProperty("OrderID");
            let oFilter = new Filter("OrderID", FilterOperator.EQ, orderId);
            let oTable = that.getView().byId("idOrdersTable");
            oTable.getBinding("items").filter(oFilter, FilterType.Application);
            that.getSplitContainerObj().to(that.createId("idOrdersPage"));
        },

        onTableRecordPress: function (oEvent) {
            let that = this;
            let productId = oEvent.getSource().getBindingContext().getProperty("ProductID");
            let oModel = that.getOwnerComponent().getModel();
            let sEntitySet = `/Products(${productId})`;
            if (!that.busyDialog) {
                that.busyDialog = new BusyDialog();
            }
            that.busyDialog.open();
            oModel.read(sEntitySet, {
                success: function (oData) {
                    that.busyDialog.close();
                    console.log(oData)
                    let oJsonModel = new JSONModel(oData)
                    that.getView().byId("idForm").setModel(oJsonModel);
                    that.getSplitContainerObj().to(that.createId("idProductDetailPage"));
                },
                error: function (oError) {
                    that.busyDialog.close();
                    console.log(oError);
                }
            })
        },

        getSplitContainerObj: function () {
            let that = this;
            let oSplitContainer = that.getView().byId("idSplitContainer");
            return oSplitContainer;
        },

        onNavPress: function () {
            let that = this;
            that.getSplitContainerObj().to(that.createId("idOrdersPage"));
        }
    });
});
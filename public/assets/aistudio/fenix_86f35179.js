(function($){
    
    $.fenix = function(){
        return {
            configurable : function(uri) {
                var _this = this;
                $.ajax({
                    url    : uri,
                    type   : "POST",
                    data   : {isAjaxConf : '1'},
                    beforeSend: function(){
                        $('#configurable-loader').show();
                    },
                    success: function(data){
                        $('#configurable-loader').hide();
                        $('#configurableData').html(data);
                    },
                    error  : function(){
                        $.checkout().error();
                        $('#configurable-loader').hide();
                    }
                });

                return false;
            },
			/*
			replaceGallery : function(options) {
                var _this = this;
				
                $.ajax({
                    url    : options.uri,
                    type   : "POST",
                    data   : {isAjaxConf : '1'},
                    beforeSend: function(){
                        alert('Показываем прелоадер');
						//$('#configurable-loader').show();
                    },
                    success: function(data){
                        alert('Скрываем прелоадер');
                        //$('#configurable-loader').hide();
                        //$('#configurableData').html(data);
                    },
                    error  : function(){
                        $.checkout().error();
                        alert('Скрываем прелоадер');
                        //$('#configurable-loader').hide();
                    }
                });
                return false;
			},
			*/
            filter : function() {
                return {
                    update : function(data){
                        
                        var _this = this,
                            _data = data;
                        
                        $.ajax({
                            url    : '/store/filter/processor',
                            type   : "POST",
                            data   : data,
                            beforeSend: function(){
                                _this.showStoppers();
                            },
                            success: function(data){
                                _this.hideStoppers();
                                $('#productsListContainer').html(data);
                                _this.updateFilterBlock(_data);
                            },
                            error  : function(){
                                $.checkout().error();
                                _this.hideStoppers();
                            }
                        });

                        return false;
                    },
                    del : function(data){
                        
                        var _this = this,
                            _data = data;
                        
                        $.ajax({
                            url    : '/store/filter/delete',
                            type   : "POST",
                            data   : data,
                            beforeSend: function(){
                                _this.showStoppers();
                            },
                            success: function(data){
                                _this.hideStoppers();
                                $('#productsListContainer').html(data);
                                _this.updateFilterBlock(_data);
                            },
                            error  : function(){
                                $.checkout().error();
                                _this.hideStoppers();
                            }
                        });

                        return false;
                    },
                    flush : function(data){
                        
                        var _this = this,
                            _data = data;
                        
                        $.ajax({
                            url    : '/store/filter/flush',
                            type   : "POST",
                            data   : data,
                            beforeSend: function(){
                                _this.showStoppers();
                            },
                            success: function(data){
                                _this.hideStoppers();
                                _this.updateFilterBlock(_data);
                                $('#productsListContainer').html(data);
                            },
                            error  : function(){
                                $.checkout().error();
                                _this.updateFilterBlock(_data);
                                _this.hideStoppers();
                            }
                        });

                        return false;
                    },
                    updateFilterBlock : function (data){
                        var _this = this;
                        
                        $.ajax({
                            url    : '/store/filter/updateblock',
                            type   : "POST",
                            data   : data,
                            success: function(data){
                                $('#products-list-filter').html(data);
                            }
                        });

                        return false;
                    },
                    
                    showStoppers : function() {
                        $('#product-filter-loader').show();
                        $('#product-loader').show();
                    },
                    hideStoppers : function() {
                        $('#product-filter-loader').hide();
                        $('#product-loader').hide();
                    }
                }
            }
        }
    }
    
    $.checkout = function (options) {
        return {
            add : function (uri, disableOpenPopup) {
                var _this = this;
                $.ajax({
                    url    : uri,
                    type   : "POST",
                    data   : {},
                    success: function(data){
                        _this.loadCheckoutDialogContent();
                        _this.updateSidebar();
                        
                        if (disableOpenPopup !== true)
                            _this.openCheckoutDialog();
                    },
                    error  : function(){
                        _this.error();
                    }
                });
                   
                return false;
            },
            
            del : function (uri) {
                var _this = this;
                $.ajax({
                    url    : uri,
                    type   : "POST",
                    data   : {},
                    success: function(data){
                        _this.loadCheckoutDialogContent();
                        _this.updateSidebar();
        
                        return false;
                    },
                    error  : function(){
                        _this.error();
                    }
                });
                   
                return false;
            },
            
            update : function (redirect) {
                var _this = this;
				$('#checkoutDialogTable_form').ajaxSubmit({
                    target  : '#checkoutDialogContent',
                    url     : '/checkout/process/update',
                    beforeSend : function(){
                        $('#checkout-loader').show();
                    },
                    success : function(){
                        _this.updateSidebar();
						
						if (redirect != undefined)
						{
							self.location.href=redirect;
						}
						else
						{
	                        $("#checkoutDialog").dialog("option", "position", ["center","center"]);
						}
						$('#checkout-loader').hide();
                    }
                });
				
                return false;
            },
            
            openCheckoutDialog : function() {

                var _this = this;
                
                $('#checkoutDialog').dialog({
                    width : 900,
                    minHeight : 100,
                    modal : true,
                    title : 'Корзина',
                    closeText : '',
                    zIndex : 100000000,
                    open : function(){
                        _this.loadCheckoutDialogContent();
                        $('.ui-widget-overlay').click(function(){
                            $('#checkoutDialog').dialog('close');
                        });
                    }
                });
            },
            loadCheckoutDialogContent : function() {

                var _this = this;

                $.ajax({
                    url    : '/checkout/process',
                    type   : "POST",
                    data   : {},
                    success: function(data){
                        $('#checkoutDialogContent').html(data);
                        $("#checkoutDialog").dialog("option", "position", ["center","center"]);
                    },
                    error  : function(){
                        _this.error();
                    }
                });
            },
            updateSidebar : function() {
                
                $.ajax({
                    url    : '/checkout/process/updatesidebar',
                    type   : "POST",
                    data   : {},
                    success: function(data){
                        $('#checkout-sidebar').html(data)
                    },
                    error  : function(){
                        _this.error();
                    }
                });
                   
                return false;
            },
            
            error : function() {
                return false;
            }
        }
    };
})( jQuery); 
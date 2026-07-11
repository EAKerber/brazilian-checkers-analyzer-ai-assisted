(function(global){
const CA=global.CheckersAnalyzer=global.CheckersAnalyzer||{};
function GameController(app){this.app=app;}
GameController.prototype.start=function(){this.app.render();};
CA.services=CA.services||{};
CA.services.GameController=GameController;
})(window);

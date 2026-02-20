using Microsoft.AspNetCore.Mvc;

namespace WebSite.Controllers
{
    public class CommunityFeedbackController : Controller
    {
        public IActionResult Index()
        {
            return View();
        }
      
        public IActionResult SaraiKaleKhan()//SaraiKaleKhan
        {
            return View();
        }
        public IActionResult AkshardhamMetro()
        {
            return View();
        }
       
        public IActionResult JangpuraRRTS()//for jangpura
        {
            return View();
        }
        public IActionResult MalviyaNagar()
        {
            return View();
        }
        public IActionResult NajafgarhPhirni()
        {
            return View();
        }

        public IActionResult Rohini()
        {
            return View();
        }
    }
}

using Microsoft.AspNetCore.Mvc;

namespace WebSite.Controllers
{
    public class HomeController : Controller
    {

        //public IActionResult Index() 
        //{ 
        //    return View();
        //}
        public IActionResult Index1() 
        {
            return View();
        }
        public IActionResult AboutUTTIPEC()
        {
            return View();
        }
        public IActionResult MinutesofGoverningBody()
        {
            return View();
        }
        public IActionResult BicycleSharing()
        {
            return View();
        }
        
        public IActionResult PrivacyPolicy()
        {
            return View();
        }
        public IActionResult Disclaimer()
        {
            return View();
        }
        public IActionResult ScreenReaderAccess()
        {
            return View();
        }
    }
}

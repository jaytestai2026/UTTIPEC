using Microsoft.AspNetCore.Mvc;

namespace WebSite.Controllers
{
    public class ContactUsController : Controller
    {
        public IActionResult Index()
        {
            return View();
        }
    }
}

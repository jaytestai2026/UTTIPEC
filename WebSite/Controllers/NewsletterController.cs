using Microsoft.AspNetCore.Mvc;

namespace WebSite.Controllers
{
    public class NewsletterController : Controller
    {
        public IActionResult Index()
        {
            return View();
        }
    }
}

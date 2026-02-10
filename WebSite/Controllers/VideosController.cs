using Microsoft.AspNetCore.Mvc;

namespace WebSite.Controllers
{
    public class VideosController : Controller
    {
        public IActionResult Index()
        {
            return View();
        }
    }
}

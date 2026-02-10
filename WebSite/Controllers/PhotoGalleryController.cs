using Microsoft.AspNetCore.Mvc;

namespace WebSite.Controllers
{
    public class PhotoGalleryController : Controller
    {
        public IActionResult Index()
        {
            return View();
        }
    }
}

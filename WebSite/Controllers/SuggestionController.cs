using Microsoft.AspNetCore.Mvc;

namespace WebSite.Controllers
{
    public class SuggestionController : Controller
    {
        public IActionResult Index()
        {
            return View();
        }
    }
}

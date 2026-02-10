using Microsoft.AspNetCore.Mvc;

namespace WebSite.Controllers
{
	public class WalkabilityController : Controller
	{
		public IActionResult Index()
		{
			return View();
		}
	}
}

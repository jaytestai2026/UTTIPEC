using Microsoft.AspNetCore.Mvc;

namespace WebSite.Controllers
{
	public class PublicNoticeController : Controller
	{
		public IActionResult Index()
		{
			return View();
		}
	}
}

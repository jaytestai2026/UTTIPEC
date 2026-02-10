using Microsoft.AspNetCore.Mvc;
using Utility.Helper;

namespace WebSite.Components.Pager
{
    public class PagerViewComponent : ViewComponent
    {
        public async Task<IViewComponentResult> InvokeAsync(int TotalCount, int pageNumber, int pageSize = 10)
        {
            PagerHelper pageHelper = new PagerHelper(TotalCount, pageNumber, pageSize);
            await Task.Run(() =>
            {

            });
            return View("Pager", pageHelper);
        }
    }
}

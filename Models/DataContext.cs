using Libraries.Models.Entity;
using Microsoft.AspNetCore.Identity.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore;

namespace Libraries.Models
{
    public class DataContext : IdentityDbContext<ApplicationUser, ApplicationRole,int>
    {
        public DataContext(DbContextOptions<DataContext> options) : base(options)
        {
        }

    }
}

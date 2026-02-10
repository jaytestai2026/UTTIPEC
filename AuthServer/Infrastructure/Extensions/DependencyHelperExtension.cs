using Repository.Common;

namespace AuthServer.Infrastructure.Extensions
{
    public class DependencyHelperExtension
    {
        public static void RegisterDependency(IServiceCollection services)
        {
            /* Common Dependencies */
            services.AddScoped<IUnitOfWork, UnitOfWork>();
            // services.AddScoped<ISiteContext, SiteContext>();
            /* Respository */


            /* Application Services */
        }
    }
}

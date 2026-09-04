using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Design;
using Microsoft.Extensions.Configuration;

namespace Infrastructure;

public class PumpkinDbContextFactory : IDesignTimeDbContextFactory<PumpkinDbContext>
{
    public PumpkinDbContext CreateDbContext(string[] args)
    {
        var basePath = Path.GetDirectoryName(typeof(PumpkinDbContextFactory).Assembly.Location);
        var configuration = new ConfigurationBuilder()
            .SetBasePath(basePath!)
            .AddJsonFile("appsettings.json", optional: false, reloadOnChange: true)
            .Build();

        var optionsBuilder = new DbContextOptionsBuilder<PumpkinDbContext>();
        var connectionString = configuration.GetConnectionString("DefaultConnection");
        
        optionsBuilder.UseNpgsql(connectionString);

        return new PumpkinDbContext(optionsBuilder.Options);
    }

    public PumpkinDbContext CreateDbContext()
    {
        return CreateDbContext([]);
    }
}
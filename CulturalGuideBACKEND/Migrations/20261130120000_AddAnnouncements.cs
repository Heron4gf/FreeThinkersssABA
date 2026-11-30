using CulturalGuideBACKEND.Data;
using Microsoft.EntityFrameworkCore.Infrastructure;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace CulturalGuideBACKEND.Migrations
{
    /// <summary>
    /// Adds the Announcements table. Written by hand in the same style as
    /// UpdateModels (raw SQL with IF NOT EXISTS) so it is safe on existing databases.
    /// </summary>
    [DbContext(typeof(AppDbContext))]
    [Migration("20261130120000_AddAnnouncements")]
    public partial class AddAnnouncements : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.Sql(@"
                CREATE TABLE IF NOT EXISTS ""Announcements"" (
                    ""Id"" INTEGER NOT NULL CONSTRAINT ""PK_Announcements"" PRIMARY KEY AUTOINCREMENT,
                    ""Country"" TEXT NOT NULL,
                    ""Title"" TEXT NOT NULL,
                    ""Body"" TEXT NOT NULL,
                    ""Url"" TEXT NULL,
                    ""Pinned"" INTEGER NOT NULL DEFAULT 0,
                    ""AuthorEmail"" TEXT NOT NULL,
                    ""CreatedAt"" TEXT NOT NULL
                );
            ");
            migrationBuilder.Sql(@"CREATE INDEX IF NOT EXISTS ""IX_Announcements_Country"" ON ""Announcements"" (""Country"");");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.Sql(@"DROP TABLE IF EXISTS ""Announcements"";");
        }
    }
}

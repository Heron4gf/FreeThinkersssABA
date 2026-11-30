using System.Security.Claims;

namespace CulturalGuideBACKEND.Services
{
    /// <summary>
    /// Who may post announcements. Referees are configured per country, as a
    /// comma-separated list of emails: Referees:CH and Referees:IT
    /// (environment variables Referees__CH and Referees__IT).
    /// </summary>
    public static class RefereeDirectory
    {
        public static readonly string[] Countries = { "CH", "IT" };

        /// <summary>Returns "CH", "IT" or null if the email is not a referee.</summary>
        public static string? CountryFor(IConfiguration config, string? email)
        {
            if (string.IsNullOrWhiteSpace(email)) return null;

            foreach (var country in Countries)
            {
                var list = config[$"Referees:{country}"] ?? string.Empty;
                var emails = list.Split(new[] { ',', ';', ' ' }, StringSplitOptions.RemoveEmptyEntries);
                if (emails.Any(e => e.Equals(email.Trim(), StringComparison.OrdinalIgnoreCase)))
                    return country;
            }
            return null;
        }

        /// <summary>Email of the authenticated caller, from the JWT.</summary>
        public static string? EmailOf(ClaimsPrincipal? user) =>
            user?.FindFirst(ClaimTypes.Email)?.Value ?? user?.FindFirst("email")?.Value;
    }
}

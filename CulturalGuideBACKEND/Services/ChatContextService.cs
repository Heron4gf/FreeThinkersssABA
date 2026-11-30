// Services/ChatContextService.cs
using System;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using Microsoft.EntityFrameworkCore;
using CulturalGuideBACKEND.Data;
using CulturalGuideBACKEND.Services;
using CulturalGuideBACKEND.Services.SwaggerEppoiService;

namespace CulturalGuideBACKEND.Services
{
    public interface IChatContextService
    {
        Task<string> BuildContextAsync(string municipality, string userId, string language);
    }

    public class ChatContextService : IChatContextService
    {
        // Practical notes for FHNW double-degree students in Camerino, from the FHNW student guide
        // "Stay at Università di Camerino" (v1.00, 2023). Roles instead of names: contacts change each year.
        private const string FhnwInCamerinoNotes = @"Notes for FHNW double-degree students in Camerino (student guide, 2023; check anything official with the offices):
- First steps, in this order: 1) codice fiscale at Agenzia delle Entrate, Camerino office (may need an appointment; you get a printed copy at once, the card takes weeks); 2) UNICAM registration at Segreterie Studenti near the Computer Science department (no appointment, check opening hours) to get the UNICAM email and matricola; 3) ERDIS Marche canteen card.
- Housing is assigned by ERDIS Marche; Mattei 1 and 2 are next to the large canteen and host many international students. Bring the Swiss medical certificate and ID/passport when you arrive. One shared laundry in Mattei 2, paid with the Cashless Laundry app. The accommodation is paid after the stay, by email instructions.
- Canteen: two ERDIS canteens; pay with the ERDIS card (no credit cards; cash only with the exact amount, full menu about 5.50 EUR in 2022/23). Top up the card in person at the ERDIS office below the canteen near Mattei.
- Apps: Cashless Laundry, Contram Mobilità (buses), Telegram (students and some teachers use it), YOUNICAM (lesson info).
- Buses: Contram lines blue, red and yellow; the student bus card needs the matricola first.
- Classes: Computer Science, Polo Carla Lodovici building A, rooms Ab1 and Lb1; lessons on site and on Webex. Ask professors directly when classes start: some do not follow the official calendar.
- Learning Agreement: tell FHNW your modules before leaving; you can change it later by sending the document again. Attend the candidate modules first. Module registration on the ESSE3 student portal.
- Exams: UNICAM grades go from 18 (pass, about a Swiss 4) to 30 (about a Swiss 6); usually several dates to choose from, and failed exams can be retaken. Autumn-semester students can write exams at FHNW in January/February, coordinated with FHNW and each UNICAM professor; no need to come back after Christmas.
- Money: SEMP (Swiss-European Mobility Programme, Movetia) grant, applied for through FHNWs double-degree administration.
- Part-time students working for their company during the stay must get the A1 certificate.
- Health: Swiss prescriptions are not valid in Italy; bring enough medication or have the prescription converted at the hospital (no appointment). The CUS sports centre gym needs a local medical check (about 40 EUR); Swiss certificates are not accepted.
- Errands: Superconti and Eurospin supermarkets; plug adapters at a small electrical shop near Da Safi kebab. Postal address: Camerino (MC) 62032 Italy.
- Student life: welcome day (ask the UNICAM tutor for Swiss students), student nights at Da Safi (Tuesday) and Dada Zen (Thursday). Places are spread out; a car helps but is not needed.
- Contacts by role: the UNICAM tutor for Swiss students, Computer Science professors, the ERDIS accommodation office; at FHNW the double-degree administration (learning agreement, SEMP) and the programme office (exams at FHNW).";

        private readonly AppDbContext _db;
        private readonly ILogger<ChatContextService> _logger;

        public ChatContextService(AppDbContext db, ILogger<ChatContextService> logger)
        {
            _logger = logger;
            _db = db;
        }

        public async Task<string> BuildContextAsync(string municipality, string userId, string language)
        {
            var cleanCity = SwaggerEppoiApiService.CleanMunicipality(municipality);
            var langCode = language?.ToLowerInvariant().StartsWith("de") == true ? "de"
                : language?.ToLowerInvariant().StartsWith("it") == true ? "it"
                : language?.ToLowerInvariant().StartsWith("fr") == true ? "fr" : "en";

            // Get user preferences
            var userPreference = await _db.ProfileVector.FirstOrDefaultAsync(p => p.UserId == userId);

            var selectedCategoriesInput = userPreference?.SelectedCategories != null
                ? userPreference.SelectedCategories
                    .Split(new[] { ',', ';' }, StringSplitOptions.RemoveEmptyEntries)
                    .Select(s => s.Trim().Trim('"', '[', ']', '\''))
                    .Where(s => !string.IsNullOrWhiteSpace(s))
                : Enumerable.Empty<string>();

            var categoriesMapped = CategoryMapper.MapMany(selectedCategoriesInput).ToList();

            var isIt = SwaggerEppoiApiService.IsItalianDestination(cleanCity, userPreference?.Country);
            var countryName = isIt ? "Italia" : "Svizzera";
            var university = isIt ? "UNICAM - Università di Camerino (Italia)" : "FHNW - Fachhochschule Nordwestschweiz, Olten (Svizzera)";

            _logger.LogInformation("Building chat context for user {UserId} in city {City} ({Country}, university {University}) with language {Language}.",
                userId, cleanCity, countryName, university, langCode);

            // Fetch POI details for this city
            var query = _db.CardItemDetails.Where(c => c.Municipality == cleanCity);

            if (categoriesMapped.Any())
            {
                query = query.Where(c => categoriesMapped.Contains(c.Category) || c.Category == null);
            }

            var categoryCards = await query.Take(15).ToListAsync();

            var sb = new StringBuilder();
            sb.AppendLine($"Destination: {cleanCity}, {countryName}");
            sb.AppendLine($"Host University: {university}");
            sb.AppendLine("The user is an exchange student staying for a semester or longer, not a short-term tourist.");
            var fromFhnw = string.Equals(userPreference?.HomeUniversity, "FHNW", StringComparison.OrdinalIgnoreCase);
            sb.AppendLine($"Home university: {(fromFhnw ? "FHNW (Fachhochschule Nordwestschweiz, Switzerland)" : "another university (not FHNW)")}");
            if (fromFhnw && isIt)
            {
                sb.AppendLine(FhnwInCamerinoNotes);
            }
            if (userPreference != null)
            {
                sb.AppendLine($"Exchange period: {userPreference.StartTime:yyyy-MM-dd} to {userPreference.EndTime:yyyy-MM-dd}");
            }

            if (categoryCards.Any())
            {
                sb.AppendLine("\nAvailable cultural attractions, sights, and places:");
                foreach (var card in categoryCards)
                {
                    sb.AppendLine($"- Title: {card.Title ?? "Attrazione Culturale"}");
                    sb.AppendLine($"  Category: {card.Category}");
                    sb.AppendLine($"  Address: {card.Address}");
                    if (!string.IsNullOrWhiteSpace(card.Description))
                    {
                        var shortDesc = card.Description.Length > 200 ? card.Description.Substring(0, 200) + "..." : card.Description;
                        sb.AppendLine($"  Description: {shortDesc}");
                    }
                    if (card.Latitude.HasValue && card.Longitude.HasValue)
                    {
                        sb.AppendLine($"  Coordinates: Lat {card.Latitude:F4}, Lon {card.Longitude:F4}");
                    }
                }
            }
            else
            {
                if (isIt)
                {
                    sb.AppendLine($"General Highlights for {cleanCity}: monumenti storici, borghi marchigiani, gastronomia tipica (ciauscolo, vincisgrassi, tartufo), sentieri dei Monti Sibillini e vita universitaria UNICAM.");
                }
                else
                {
                    sb.AppendLine($"General Highlights for {cleanCity}: musei e monumenti storici elvetici, gastronomia svizzera (grotti & fondue), lungolago e fiumi, percorsi panoramici alpini e campus FHNW.");
                }
            }

            return sb.ToString();
        }
    }
}
using CulturalGuideBACKEND.Data;
using CulturalGuideBACKEND.Models;
using CulturalGuideBACKEND.Services;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace CulturalGuideBACKEND.Controllers;

/// <summary>
/// Announcements from the university referee. Everyone can read them;
/// only the referee configured for a country can post or delete there.
/// </summary>
[ApiController]
[Route("api/[controller]")]
public class AnnouncementsController : ControllerBase
{
    private readonly AppDbContext _db;
    private readonly IConfiguration _config;

    public AnnouncementsController(AppDbContext db, IConfiguration config)
    {
        _db = db;
        _config = config;
    }

    /// <summary>Announcements for one country, pinned first, newest first.</summary>
    [AllowAnonymous]
    [HttpGet]
    public async Task<IActionResult> List([FromQuery] string country = "CH", [FromQuery] int limit = 50)
    {
        var code = country.ToUpperInvariant();
        var items = await _db.Announcements
            .Where(a => a.Country == code)
            .OrderByDescending(a => a.Pinned)
            .ThenByDescending(a => a.CreatedAt)
            .Take(Math.Clamp(limit, 1, 100))
            .Select(a => new { a.Id, a.Country, a.Title, a.Body, a.Url, a.Pinned, a.CreatedAt })
            .ToListAsync();
        return Ok(items);
    }

    /// <summary>Tells the frontend whether the caller is a referee, and for which country.</summary>
    [Authorize]
    [HttpGet("me")]
    public IActionResult Me()
    {
        var country = RefereeDirectory.CountryFor(_config, RefereeDirectory.EmailOf(User));
        return Ok(new { refereeCountry = country });
    }

    [Authorize]
    [HttpPost]
    public async Task<IActionResult> Create([FromBody] AnnouncementRequest request)
    {
        var email = RefereeDirectory.EmailOf(User);
        var refereeCountry = RefereeDirectory.CountryFor(_config, email);
        var country = request.Country.ToUpperInvariant();

        if (refereeCountry == null || refereeCountry != country)
            return Forbid();

        if (!string.IsNullOrWhiteSpace(request.Url) &&
            !(Uri.TryCreate(request.Url, UriKind.Absolute, out var uri) && (uri.Scheme == "https" || uri.Scheme == "http")))
            return BadRequest(new { message = "The link must start with https://" });

        var announcement = new Announcement
        {
            Country = country,
            Title = request.Title.Trim(),
            Body = request.Body.Trim(),
            Url = string.IsNullOrWhiteSpace(request.Url) ? null : request.Url.Trim(),
            Pinned = request.Pinned,
            AuthorEmail = email!,
            CreatedAt = DateTime.UtcNow,
        };

        _db.Announcements.Add(announcement);
        await _db.SaveChangesAsync();
        return Ok(new { announcement.Id, announcement.Country, announcement.Title, announcement.Body, announcement.Url, announcement.Pinned, announcement.CreatedAt });
    }

    [Authorize]
    [HttpDelete("{id:int}")]
    public async Task<IActionResult> Delete(int id)
    {
        var announcement = await _db.Announcements.FindAsync(id);
        if (announcement == null) return NotFound();

        var refereeCountry = RefereeDirectory.CountryFor(_config, RefereeDirectory.EmailOf(User));
        if (refereeCountry != announcement.Country)
            return Forbid();

        _db.Announcements.Remove(announcement);
        await _db.SaveChangesAsync();
        return NoContent();
    }
}

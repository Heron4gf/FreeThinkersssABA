using System.ComponentModel.DataAnnotations;

namespace CulturalGuideBACKEND.Models
{
    /// <summary>
    /// A notice posted by a university referee (e.g. the International Office)
    /// for the exchange students of one host country.
    /// </summary>
    public class Announcement
    {
        [Key]
        public int Id { get; set; }

        /// <summary>"CH" (FHNW Olten) or "IT" (UNICAM Camerino).</summary>
        [Required, MaxLength(2)]
        public string Country { get; set; } = "CH";

        [Required, MaxLength(200)]
        public string Title { get; set; } = string.Empty;

        [Required, MaxLength(4000)]
        public string Body { get; set; } = string.Empty;

        /// <summary>Optional link, for example to a course page or a registration form.</summary>
        [MaxLength(1000)]
        public string? Url { get; set; }

        public bool Pinned { get; set; }

        [MaxLength(320)]
        public string AuthorEmail { get; set; } = string.Empty;

        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
    }

    /// <summary>Body of POST /api/announcements.</summary>
    public class AnnouncementRequest
    {
        [Required, MaxLength(2)]
        public string Country { get; set; } = string.Empty;

        [Required, MaxLength(200)]
        public string Title { get; set; } = string.Empty;

        [Required, MaxLength(4000)]
        public string Body { get; set; } = string.Empty;

        [MaxLength(1000)]
        public string? Url { get; set; }

        public bool Pinned { get; set; }
    }
}

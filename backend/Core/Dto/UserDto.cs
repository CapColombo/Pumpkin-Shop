namespace Core.Dto;

public sealed class UserDto
{
    public int Id { get; set; }
    public string Email { get; set; } = string.Empty;
    public string Role { get; set; } = "user";
    public string? Name { get; set; }
    public string? Phone { get; set; }
    public string? Address { get; set; }
    // public string? Avatar { get; set; }
    public List<int> Favorites { get; set; } = [];
    // public DateTime CreatedAt { get; set; }
}
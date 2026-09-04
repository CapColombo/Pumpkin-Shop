using AutoMapper;
using BCrypt.Net;
using Core.Constants;
using Core.Dto;
using Core.Dto.Requests;
using Core.Dto.Responses;
using Core.Entities;
using Core.Interfaces;
using Infrastructure.Common;
using Infrastructure.Repositories.Interfaces;
using Microsoft.Extensions.Logging;

namespace Infrastructure.Services;

public class AuthService : IAuthService
{
    private readonly IUserRepository _userRepository;
    private readonly IJwtService _jwtService;
    private readonly IMapper _mapper;
    private readonly ILogger<AuthService> _logger;

    public AuthService(
        IUserRepository userRepository,
        IJwtService jwtService,
        IMapper mapper,
        ILogger<AuthService> logger)
    {
        _userRepository = userRepository;
        _jwtService = jwtService;
        _mapper = mapper;
        _logger = logger;
    }

    public async Task<AuthResponse> LoginAsync(LoginRequest request, CancellationToken token)
    {
        var user = await _userRepository.GetByEmailAsync(request.Email, token);
        
        if (user == null || !VerifyPassword(request.Password, user.PasswordHash))
        {
            _logger.LogWarning("Failed login attempt for email: {Email}", request.Email);
            throw new UnauthorizedAccessException("Неверный email или пароль");
        }

        var tokenString = _jwtService.GenerateToken(user);
        var userDto = _mapper.Map<UserDto>(user);
        
        return new AuthResponse { Token = tokenString, User = userDto };
    }

    public async Task<AuthResponse> RegisterAsync(RegisterRequest request, CancellationToken token)
    {
        var existing = await _userRepository.GetByEmailAsync(request.Email, token);
        if (existing != null)
        {
            _logger.LogWarning("Registration attempt with existing email: {Email}", request.Email);
            throw new InvalidOperationException("Пользователь с таким email уже существует");
        }

        var user = _mapper.Map<UserEntity>(request);
        user.PasswordHash = HashPassword(request.Password);
        user.Role = Roles.User;

        var response = await _userRepository.SaveAsync(user, token);
        if (!response.IsSuccess)
        {
            _logger.LogError("Failed to save user: {Message}", response.Error?.Message);
            throw new InvalidOperationException(response.Error?.Message ?? "Ошибка регистрации");
        }

        var tokenString = _jwtService.GenerateToken(user);
        var userDto = _mapper.Map<UserDto>(user);
        
        return new AuthResponse { Token = tokenString, User = userDto };
    }

    public async Task<UserDto?> GetCurrentUserAsync(int userId, CancellationToken token)
    {
        var response = await _userRepository.GetByIdAsync(userId, token);
        
        if (!response.IsSuccess || response.Data == null)
            return null;

        return _mapper.Map<UserDto>(response.Data);
    }

    private static string HashPassword(string password) =>
        BCrypt.Net.BCrypt.HashPassword(password);

    private static bool VerifyPassword(string password, string hash) =>
        BCrypt.Net.BCrypt.Verify(password, hash);
}
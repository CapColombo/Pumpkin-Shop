FROM mcr.microsoft.com/dotnet/sdk:8.0 AS build

WORKDIR /src

COPY backend/Core/*.csproj Core/
COPY backend/Infrastructure/*.csproj Infrastructure/
COPY backend/PumpkinShopWebApi/*.csproj PumpkinShopWebApi/

RUN dotnet restore "PumpkinShopWebApi/PumpkinShopWebApi.csproj"

COPY backend/ .

WORKDIR "/src/PumpkinShopWebApi"
RUN dotnet build "PumpkinShopWebApi.csproj" -c Release -o /app/build

FROM build AS publish
RUN dotnet publish "PumpkinShopWebApi.csproj" -c Release -o /app/publish

FROM mcr.microsoft.com/dotnet/aspnet:8.0 AS final
WORKDIR /app
EXPOSE 5000

ENV ASPNETCORE_ENVIRONMENT=Production
ENV ASPNETCORE_URLS=http://+:5000

COPY --from=publish /app/publish .

ENTRYPOINT ["dotnet", "PumpkinShopWebApi.dll"]
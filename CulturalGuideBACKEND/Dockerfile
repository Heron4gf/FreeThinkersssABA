# ---- build ----
FROM mcr.microsoft.com/dotnet/sdk:10.0 AS build
WORKDIR /src

COPY CulturalGuideBACKEND.csproj ./
RUN dotnet restore CulturalGuideBACKEND.csproj

COPY . ./
RUN dotnet publish CulturalGuideBACKEND.csproj -c Release -o /out --no-restore

# ---- runtime ----
FROM mcr.microsoft.com/dotnet/aspnet:10.0
WORKDIR /app

COPY --from=build /out ./

# SQLite lives on a volume mounted here; owned by the non-root "app" user of the image
RUN mkdir -p /app/data && chown -R app:app /app/data

ENV ASPNETCORE_HTTP_PORTS=8080 \
    ASPNETCORE_ENVIRONMENT=Production \
    ConnectionStrings__DefaultConnection="Data Source=/app/data/app.db"

USER app
EXPOSE 8080
ENTRYPOINT ["dotnet", "CulturalGuideBACKEND.dll"]

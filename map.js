
document.addEventListener("DOMContentLoaded", function () {

    const mapElement = document.getElementById("map");
    if (!mapElement) return;

    const map = L.map("map").setView([8.37, 124.86], 14);

    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
    }).addTo(map);

    const locations = [
        {
            name: "Northern Bukidnon State College",
            address: "Northern Bukidnon State College, Kihare, Tankulan, Manolo Fortich, Bukidnon, Philippines"
        },
        {
            name: "Jollibee",
            address: "Jollibee, Manolo Fortich, Bukidnon, Philippines"
        },
        {
            name: "Manolo Fortich Police Station",
            address: "Manolo Fortich Police Station, Bukidnon, Philippines"
        },
        {
            name: "Manolo Fortich Fire Station",
            address: "Manolo Fortich Fire Station, Bukidnon, Philippines"
        },
        {
            name: "Municipal Hall",
            address: "Manolo Fortich Municipal Hall, Bukidnon, Philippines"
        },
        {
            name: "Centennial Plaza",
            address: "Manolo Fortich Centennial Plaza, Bukidnon, Philippines"
        },
        {
            name: "NBSC Learning Resource Center",
            address: "Northern Bukidnon State College Learning Resource Center, Manolo Fortich, Bukidnon, Philippines"
        },
        {
            name: "NBSC Gym",
            address: "Northern Bukidnon State College Gym, Manolo Fortich, Bukidnon, Philippines"
        },
        {
            name: "NBSC Clinic",
            address: "Northern Bukidnon State College Clinic, Manolo Fortich, Bukidnon, Philippines"
        },
        {
            name: "Our Lady of the Immaculate Conception Church",
            address: "Our Lady of the Immaculate Conception Church, Manolo Fortich, Bukidnon, Philippines"
        },
        {
            name: "Manolo Fortich Public Market",
            address: "Manolo Fortich Public Market, Bukidnon, Philippines"
        },
        {
            name: "Manolo Fortich Central Station",
            address: "Manolo Fortich Central Station, Bukidnon, Philippines"
        }
    ];

    async function loadLocations() {

        const bounds = [];

        for (const place of locations) {

            try {
                const url =
                    "https://nominatim.openstreetmap.org/search?format=json&limit=1&q="
                    + encodeURIComponent(place.address);

                const response = await fetch(url);
                const results = await response.json();

                if (results.length > 0) {

                    const latitude = Number(results[0].lat);
                    const longitude = Number(results[0].lon);

                    L.marker([latitude, longitude])
                        .addTo(map)
                        .bindPopup("<b>" + place.name + "</b>");

                    bounds.push([latitude, longitude]);

                }

            } catch (error) {
                console.error("Unable to load:", place.name);
            }

            // Avoid sending geocoding requests too quickly.
            await new Promise(resolve => setTimeout(resolve, 1100));
        }

        if (bounds.length > 0) {
            map.fitBounds(bounds, { padding: [30, 30] });
        }

        document.getElementById("mapStatus").textContent =
            "Map loading finished. " + bounds.length +
            " of " + locations.length + " locations found.";
    }

    loadLocations();

});

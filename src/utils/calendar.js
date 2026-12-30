export function buildGoogleCalendarUrl(event) {
    const params = new URLSearchParams({
        action: "TEMPLATE",
        text: event.title,
        dates: `${event.startUtc}/${event.endUtc}`,
        location: event.location,
        details: event.description,
        ctz: event.timezone,
    });
    return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

function escapeIcsText(value = "") {
    return String(value)
        .replaceAll("\\", "\\\\")
        .replaceAll(";", "\\;")
        .replaceAll(",", "\\,")
        .replaceAll("\r\n", "\\n")
        .replaceAll("\n", "\\n");
}

export function downloadIcsFile(event) {
    const nowStamp = new Date()
        .toISOString()
        .replace(/[-:]/g, "")
        .replace(/\.\d{3}Z$/, "Z");
    const lines = [
        "BEGIN:VCALENDAR",
        "VERSION:2.0",
        "PRODID:-//Bin Tot Nghiep//2027//VI",
        "CALSCALE:GREGORIAN",
        "METHOD:PUBLISH",
        "BEGIN:VEVENT",
        `UID:graduation-pham-trong-nguyen-2027@local`,
        `DTSTAMP:${nowStamp}`,
        `DTSTART:${event.startUtc}`,
        `DTEND:${event.endUtc}`,
        `SUMMARY:${escapeIcsText(event.title)}`,
        `LOCATION:${escapeIcsText(event.location)}`,
        `DESCRIPTION:${escapeIcsText(event.description)}`,
        `URL:${event.mapsUrl}`,
        "END:VEVENT",
        "END:VCALENDAR",
    ];

    const blob = new Blob([`${lines.join("\r\n")}\r\n`], {
        type: "text/calendar;charset=utf-8",
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = event.fileName;
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

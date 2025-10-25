export function epochToHumanReadable(epochMilliseconds: any) {
    const date = new Date(epochMilliseconds * 1000);

    const formattedDate = date.toLocaleString();
    return formattedDate;
}
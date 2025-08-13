// This file contains utility functions for formatting strings and other data.

export const capitalizeFirstLetter = (string: string): string => {
    return string.charAt(0).toUpperCase() + string.slice(1);
};

export const formatDate = (dateString: string): string => {
    const options: Intl.DateTimeFormatOptions = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString(undefined, options);
};

export const truncateString = (str: string, num: number): string => {
    if (str.length > num) {
        return str.slice(0, num) + '...';
    }
    return str;
};
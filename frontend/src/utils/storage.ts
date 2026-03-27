export const getItems = <T>(key: string): T | null => {
    try {
        const savedItem = localStorage.getItem(key);
        if (!savedItem) {
            return null;
        }
        return JSON.parse(savedItem) as T || null;
    } catch (err) {
        console.error(err)
        return null;
    }
}

export const setItems = <T>(key: string, value: T): boolean => {
    try {
        const stringfyItem = JSON.stringify(value);
        localStorage.setItem(key, stringfyItem);
        return true;
    } catch (err) {
        console.error(err);
        return false;
    }
}

export const removeItem = (key: string): boolean => {
    try {
        localStorage.removeItem(key);
        return true;
    } catch (err) {
        console.error(err);
        return false;
    }
}

export const clear = () => {
    localStorage.clear();
}
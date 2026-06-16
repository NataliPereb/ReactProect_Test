export class MarvelCervice {
    _apiBase =
        process.env.REACT_APP_API_BASE ||
        "https://marvel-server-zeta.vercel.app/";
    _apiKey = `apikey=${process.env.REACT_APP_MARVEL_KEY}`;

    _getFallbackChar = () => {
        return {
            name: "Не удалось загрузить",
            description: "Попробуйте обновить страницу",
            img: "https://via.placeholder.com/180",
            homepage: "#",
            wiki: "#",
        };
    };
    getResource = async (url) => {
        try {
            const res = await fetch(url);

            if (!res.ok) {
                throw Error("Ошибка");
            }

            return await res.json();
        } catch (er) {
            console.error(er);
            throw er;
        }
    };

    getAllCharacters = async () => {
        try {
            const res = await this.getResource(
                `${this._apiBase}characters?limit=20&${this._apiKey}`,
            );
            return res.data.results.map(this._transformChar);
        } catch (error) {
            console.error("Ошибка загрузки списка:", error);
            return [];
        }
    };
    getCharacters = async (id) => {
        try {
            const res = await this.getResource(
                `${this._apiBase}characters/${id}?${this._apiKey}`,
            );
            return this._transformChar(res.data.results[0]);
        } catch (error) {
            console.error(`Ошибка загрузки персонажа ${id}:`, error);
            return this._getFallbackChar();
        }
    };

    _transformChar = (char) => {
        return {
            name: char.name,
            description: char.description,
            img: char.thumbnail.path + `.` + char.thumbnail.extension,
            homepage: char.urls[0].url,
            wiki: char.urls[1].url,
        };
    };
}

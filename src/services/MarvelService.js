export class MarvelCervice {
    _apiBase =
        process.env.REACT_APP_API_BASE ||
        "https://marvel-server-zeta.vercel.app/";
    _apiKey = `apikey=${process.env.REACT_APP_MARVEL_KEY}`;

    getResource = async (url) => {
        const res = await fetch(url);
        if (!res.ok) {
            throw new Error(`Ошибка ${res.status}`);
        }
        return await res.json();
    };

    getAllCharacters = async () => {
        const res = await this.getResource(
            `/characters?limit=9&offset=9&${this._apiKey}`,
        );
        return res.data.results.map(this._transformChar);
    };
    getCharacters = async (id) => {
        const res = await this.getResource(`/characters/${id}?${this._apiKey}`);
        return this._transformChar(res.data.results[0]);
    };

    _transformChar = (char) => {
        return {
            name: char.name,
            description: char.description || "Описание отсутствует",
            img: `${char.thumbnail.path}.${char.thumbnail.extension}`,
            homepage: char.urls[0].url,
            wiki: char.urls[1].url,
        };
    };
}

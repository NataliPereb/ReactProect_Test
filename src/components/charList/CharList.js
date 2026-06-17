import "./charList.scss";
// import abyss from "../../resources/img/abyss.jpg";
import { Component } from "react";
import { MarvelCervice } from "../../services/MarvelService";
import { Spinner } from "../spiner/Spiner";
import { ErrorMessage } from "../errorMessage/ErrorMassage";

class CharList extends Component {
    state = {
        char: [],
        loading: true,
        error: false,
    };
    marvelService = new MarvelCervice();
    componentDidMount() {
        // console.log("Mount!");
        this.updateChar();
    }

    updateChar = () => {
        this.marvelService
            .getAllCharacters()
            .then((res) =>
                this.setState({
                    char: res,
                    loading: false,
                }),
            )
            .catch(this.onError);
    };
    onError = () => {
        this.setState({
            loading: false,
            error: true,
        });
    };
    render() {
        const { char, loading, error } = this.state;
        const errorMesage = error ? <ErrorMessage /> : null;
        const spinner = loading ? <Spinner /> : null;
        return (
            <div className="char__list">
                {errorMesage}
                {spinner}
                <ul className="char__grid">
                    {char.map((item, index) => (
                        <li className="char__item" key={index}>
                            <img src={item.img} alt="Картинка" />
                            <div className="char__name">{item.name} </div>
                        </li>
                    ))}
                </ul>
                <button className="button button__main button__long">
                    <div className="inner">load more</div>
                </button>
            </div>
        );
    }
}

export default CharList;

import { Component } from "react";

class Content extends Component {
  constructor(props) {
    super(props);
    this.state = {
      isActive9: false,
      isActive10: false,
    };
  }

  toggle9 = () => {
    this.setState({ isActive9: !this.state.isActive9 });
  };

  toggle10 = () => {
    this.setState({ isActive10: !this.state.isActive10 });
  };

  render() {
    return (
      <main>
        <p>Гобі:</p>
        <ul>
          <li>Комп'ютерні ігри</li>
          <li>Кіно</li>
          <li
            onClick={this.toggle9}
            className={this.state.isActive9 ? "click-1" : "click-2"}
            style={{ cursor: "pointer" }}
          >
            Фото
          </li>
          <li
            onClick={this.toggle10}
            className={this.state.isActive10 ? "click-1" : "click-2"}
            style={{ cursor: "pointer" }}
          >
            Книги
          </li>
          <li>Настільні ігри</li>
        </ul>

        <p>Улюблені фільми:</p>
        <ol>
          <li>Гра на пониження</li>
          <li>Раціональна людина</li>
          <li>Відмінниця легкої поведінки</li>
        </ol>

        <p>
          Львів — це найбільше місто на заході України, адміністративний центр
          Львівської області та культурна столиця країни. Місто заснував близько
          1256 року король Данило Галицький і назвав на честь свого сина Лева.
        </p>
      </main>
    );
  }
}

export default Content;
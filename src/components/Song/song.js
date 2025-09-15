/* eslint-disable no-useless-constructor */
import React, {Component} from "react";

class Song extends Component{

    constructor(props){
        super(props);
    }

  componentDidMount(){
    console.log("El componente Song se ha mostrado en el DOM");
  }

    render(){
        return(
            <section className="main__tabla">
                <section className="main__detalle">
                    <article className="number__list">
                        <p>{this.props.idSong}</p>
                    </article>
                    <article className="album">
                        <p>{this.props.albumSong}</p>
                    </article>
                    <article className="title__list">
                        <p>{this.props.titleSong}</p>
                        <p>{this.props.artistSong}</p>
                    </article>
                </section>
                <section>
                    <p>{this.props.durationSong}</p>
                </section>
            </section>
        )
    }
}

export default Song;
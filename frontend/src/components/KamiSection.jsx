import React from 'react';
import '../styles/Kami.css';

function KamiSection() {
    return (
        <section className="kami-section">
            <div className="container">
                <h2>Tentang Kami</h2>
                <p2>
                    Kami adalah tim yang berkomitmen untuk memberikan pengalaman yang luar biasa kepada pengguna.
                    Dengan komitmen terhadap kualitas, kami berkomitmen untuk memberikan pengalaman yang luar biasa kepada pengguna.
                </p2> <br />
                <p2>
                    Lorem ipsum dolor sit, amet consectetur adipisicing elit. Maiores error fugit est ad provident perspiciatis temporibus,
                    ipsa, accusantium quam adipisci quia quaerat porro earum, ea deleniti doloremque eveniet quod iste.
                </p2>
                <br />
            </div>
            <div className="konten">
                <img src="/img/ibrra.jpg" alt="photo kelompok" />
            </div>
            <div className="grid-card">
                <div className='card-anggota'>
                    <div className='card-foto'>
                        <img src="https://via.placeholder.com/150" alt="Raka Ramadhan" />
                    </div>
                    <h3 className='card-nama'>Raka Ramadhan</h3>
                    <p className='card-npm'>202243502351</p>
                    <span className='card-job'>Data Base</span>
                </div>
                <div className='card-anggota'>
                    <div className='card-foto'>
                        <img src="/img/ppbono.jpg" alt="Fadillah Bondan" />
                    </div>
                    <h3 className='card-nama'>Fadillah Bondan</h3>
                    <p className='card-npm'>202243502354</p>
                    <span className='card-job'>Back End</span>
                </div>
                <div className='card-anggota'>
                    <div className='card-foto'>
                        <img src="https://via.placeholder.com/150" alt="Rakha Ahmad" />
                    </div>
                    <h3 className='card-nama'>Rakha Ahmad</h3>
                    <p className='card-npm'>202243502349</p>
                    <span className='card-job'>Front End</span>
                </div>
            </div>
        </section>
    );
}

export default KamiSection;
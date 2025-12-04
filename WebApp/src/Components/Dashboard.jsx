import './Dashboard.css'

export default function Dashboard(){

    const style={
        slideDiv:{
            textAlign:"center",
            backgroundColor:"#f4f4f4",
            padding:"20px",
            borderRadius:"15px",
            boxShadow:"2px 4px 6px gray",
            marginTop:"20px",
            width:"1000px",
            height:"auto",

        },
        img1:{
            width:"400px",
            borderRadius:"15px",
            marginTop:"15px",
            marginBottom:"15px",

        },
        h1Sec:{
            color:"blueviolet",
            fontWeight:"bold",
            marginBottom:"10px",

        },
        FullBox:{
            display:"flex",
            justifyContent:"space-around",
            marginTop:"30px"
        }
    }


    return(
        <>
            <div>
                <h1>Welcome <span>COURSEHUB</span>,</h1>
                <h3>A Attractive Learning Partner For You, Anytime Anywhere </h3>

                <button className="btn1">Join Now</button>

                <div style={style.FullBox}>
                    <div id="carouselExampleInterval" className="carousel slide carousel-fade" data-bs-ride="carousel">
                    <div class="carousel-inner">
                        <div class="carousel-item active" data-bs-interval="5000">
                             <div style={style.slideDiv}>
                                <h1 style={style.h1Sec} >The Full Stack Courses Availabe</h1>
                                <h3>Online-Offline Sections Available</h3>
                                <h4 style={style.h1Sec}>Quick Start With Your Career</h4>
                                <img style={style.img1} src="https://liveassets.ca/wp-content/uploads/2022/01/523-5237005_developing-full-stack-developer-png-transparent-png.png" alt="img1" />
                             </div>
                        </div>
                        <div class="carousel-item" data-bs-interval="5000">
                             <div style={style.slideDiv}>
                                <h1 style={style.h1Sec} >Data Science Courses Avilable</h1>
                                <h3>Online-Offline Sections Available</h3>
                                <h4 style={style.h1Sec}>Quick Start With Your Career</h4>
                                <img style={style.img1} src="https://www.learntoupgrade.com/s/store/courses/5e8c16ba0cf27666c8dbbf19/cover.jpg?v=1" alt="img1" />
                             </div>
                        </div>
                        <div class="carousel-item" data-bs-interval="5000">
                                <div style={style.slideDiv}>
                                <h1 style={style.h1Sec} >NetWorking Courses Availabe</h1>
                                <h3>Online-Offline Sections Available</h3>
                                <h4 style={style.h1Sec}>Quick Start With Your Career</h4>
                                <img style={style.img1} src="https://w7.pngwing.com/pngs/662/295/png-transparent-person-sitting-on-rolling-chair-using-computer-on-desk-illustration-programmer-computer-programming-laptop-professional-architectural-engineer-material-electronics-computer-desktop-thumbnail.png" alt="img1" />
                             </div>
                        </div>
                    </div>
                    <button class="carousel-control-prev" type="button" data-bs-target="#carouselExampleInterval" data-bs-slide="prev">
                        <span class="carousel-control-prev-icon" aria-hidden="true"></span>
                        <span class="visually-hidden">Previous</span>
                    </button>
                    <button class="carousel-control-next" type="button" data-bs-target="#carouselExampleInterval" data-bs-slide="next">
                        <span class="carousel-control-next-icon" aria-hidden="true"></span>
                        <span class="visually-hidden">Next</span>
                    </button>
                    </div>
                </div>
            </div>

            
        </>
    )
}
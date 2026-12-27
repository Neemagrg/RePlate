
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Heart,
  Leaf,
  Search,
  ShieldCheck,
  Truck,
  Utensils,
  Users,
  Recycle,
} from "lucide-react";

function Home() {
  return (
    <div className="home-page">

      {/* Hero Section */}
      <section className="hero">
        <div className="hero-container">
          <div className="hero-content">
            <span className="hero-tag">
              <Leaf size={16} /> Reduce Food Waste, Share More
            </span>

            <h1>
              Good Food Deserves
              <span> Another Chance.</span>
            </h1>

            <p>
              RePlate connects food donors with people and communities
              who can use surplus food. Together, we can reduce waste
              and make better use of available resources.
            </p>

            <div className="hero-buttons">
              <Link to="/donations" className="primary-btn">
                Explore Food <ArrowRight size={18} />
              </Link>

              <Link to="/register" className="secondary-btn">
                Become a Donor
              </Link>
            </div>

            <div className="hero-note">
              <ShieldCheck size={18} />
              Responsible sharing starts with proper food handling.
            </div>
          </div>

          <div className="hero-visual">
            <div className="hero-image-card">
              <div className="hero-image-placeholder">
                <div className="hero-image-text">
                  <Utensils size={45} />
                  <h2>Share Food, Spread Hope</h2>
                  <p>Every meal shared makes a difference.</p>
                </div>
              </div>

              <div className="floating-card floating-top">
                <span className="floating-icon">
                  <Heart size={20} />
                </span>
                <div>
                  <strong>Share Surplus</strong>
                  <small>Make food useful</small>
                </div>
              </div>

              <div className="floating-card floating-bottom">
                <span className="floating-icon">
                  <Recycle size={20} />
                </span>
                <div>
                  <strong>Reduce Waste</strong>
                  <small>Support sustainability</small>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Introduction */}
      <section className="intro-section section-padding">
        <div className="section-heading">
          <span className="section-tag">ABOUT REPLATE</span>
          <h2>Turning Surplus Into <span>Opportunity</span></h2>
          <p>
            A simple platform that helps connect available food with
            people who can make use of it instead of letting it go to waste.
          </p>
        </div>

        <div className="intro-grid">
          <div className="intro-card">
            <div className="feature-icon green">
              <Heart size={27} />
            </div>
            <h3>Share Surplus Food</h3>
            <p>
              Donors can list surplus food with details such as quantity,
              category, location and expiry information.
            </p>
          </div>

          <div className="intro-card">
            <div className="feature-icon orange">
              <Users size={27} />
            </div>
            <h3>Connect With Recipients</h3>
            <p>
              Recipients can browse available listings and request
              food that meets their requirements.
            </p>
          </div>

          <div className="intro-card">
            <div className="feature-icon blue">
              <Recycle size={27} />
            </div>
            <h3>Use Resources Better</h3>
            <p>
              Suitable items that are not appropriate for human
              consumption may have alternative uses after proper review.
            </p>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="how-section section-padding">
        <div className="section-heading">
          <span className="section-tag">HOW IT WORKS</span>
          <h2>Simple Steps, <span>Meaningful Impact</span></h2>
          <p>
            RePlate makes the process of sharing and requesting
            surplus food straightforward.
          </p>
        </div>

        <div className="steps-grid">
          <div className="step-card">
            <div className="step-number">01</div>
            <div className="step-icon"><Utensils size={28} /></div>
            <h3>List Surplus Food</h3>
            <p>
              Donors register and publish available surplus food
              with the necessary details.
            </p>
          </div>

          <div className="step-card">
            <div className="step-number">02</div>
            <div className="step-icon"><Search size={28} /></div>
            <h3>Find Suitable Food</h3>
            <p>
              Recipients browse and filter listings according to
              their needs and location.
            </p>
          </div>

          <div className="step-card">
            <div className="step-number">03</div>
            <div className="step-icon"><Heart size={28} /></div>
            <h3>Request and Approve</h3>
            <p>
              Recipients send requests, and donors can approve
              or decline them.
            </p>
          </div>

          <div className="step-card">
            <div className="step-number">04</div>
            <div className="step-icon"><Truck size={28} /></div>
            <h3>Collect and Share</h3>
            <p>
              Approved donations can be collected and their
              status updated on the platform.
            </p>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="category-section section-padding">
        <div className="section-heading">
          <span className="section-tag">EXPLORE LISTINGS</span>
          <h2>Discover Available <span>Resources</span></h2>
          <p>
            Browse different types of surplus food and resources
            shared through RePlate.
          </p>
        </div>

        <div className="category-grid">
          <div className="category-card">
            <div className="category-emoji">🥬</div>
            <h3>Vegetables</h3>
            <p>Fresh surplus vegetables.</p>
          </div>

          <div className="category-card">
            <div className="category-emoji">🍎</div>
            <h3>Fruits</h3>
            <p>Available surplus fruits.</p>
          </div>

          <div className="category-card">
            <div className="category-emoji">🍞</div>
            <h3>Bakery</h3>
            <p>Bread and bakery products.</p>
          </div>

          <div className="category-card">
            <div className="category-emoji">🍱</div>
            <h3>Prepared Food</h3>
            <p>Suitable prepared food items.</p>
          </div>
        </div>

        <div className="center-button">
          <Link to="/donations" className="primary-btn">
            Browse All Listings <ArrowRight size={18} />
          </Link>
        </div>
      </section>

      {/* Food Safety */}
      <section className="safety-section section-padding">
        <div className="safety-content">
          <span className="section-tag">FOOD SAFETY MATTERS</span>
          <h2>Sharing Food Starts With <span>Safety</span></h2>
          <p>
            Learn about food storage, handling, date labels and
            category-specific guidance before sharing or using food.
            RePlate provides educational information to encourage
            responsible food handling.
          </p>

          <Link to="/blog" className="primary-btn">
            Explore Food Safety <ArrowRight size={18} />
          </Link>
        </div>

        <div className="safety-visual">
          <div className="safety-image-content">
            <ShieldCheck size={55} />
            <h3>Safe Handling</h3>
            <p>Responsible food sharing for everyone.</p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="cta-section">
        <div className="cta-content">
          <span>BE PART OF THE CHANGE</span>
          <h2>Have Surplus Food? Make It Count.</h2>
          <p>
            Join RePlate and help connect surplus food with
            people and communities that can use it.
          </p>

          <Link to="/register" className="cta-btn">
            Join RePlate <ArrowRight size={18} />
          </Link>
        </div>
      </section>

    </div>
  );
}

export default Home;

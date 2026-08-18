import Image from "next/image";

export default function Hero() {
  return(
      <section>
          <div>
              {/* Profile picture*/}
              <div>
                  <Image
                  src="/meow.png"
                  alt="Image of Joeseph Roseberry"
                  width={400}
                  height={400}
                  className="aspect-square object-cover rounded-2xl w-64 h-64 sm:w-80 sm:h-80 shadow-lg"
                  />
              </div>

              {/* Headline */}
              <div>
                  Headline and Text
              </div>

              {/* Buttons */}
              <div>
                  Buttons
              </div>
          </div>
      </section>
  );
  }

import Spline from "@splinetool/react-spline";

function Hero3D() {
  return (
    <div style={{ width: "100%", height: "500px" }}>
      {/* Spline ka scene load karein */}
      <Spline scene="https://prod.spline.design/HpRccZ1EQjWQgxTO/scene.splinecode" />
    </div>
  );
}

export default Hero3D;

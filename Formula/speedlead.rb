class Speedlead < Formula
  desc "Search the Speedlead commercial services directory in English or Spanish"
  homepage "https://speedlead.app/developers"
  url "https://raw.githubusercontent.com/salonecapital/homebrew-tap/v1.0.0/cli/speedlead.mjs"
  version "1.0.0"
  sha256 "2de9739ea47b804c6374a624cf30c65f15aef9185edbc3afa55bac71613f31cc"

  depends_on "node"

  def install
    bin.install "speedlead.mjs" => "speedlead"
  end

  test do
    assert_equal version.to_s, shell_output("#{bin}/speedlead --version").strip
    assert_match "Speedlead CLI", shell_output("#{bin}/speedlead --help")
  end
end

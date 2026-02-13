{
  description = "Marp slide development environment with Bun and Tailwind CSS";

  inputs = {
    nixpkgs.url = "github:NixOS/nixpkgs/nixos-unstable";
    flake-utils.url = "github:numtide/flake-utils";
  };

  outputs = { self, nixpkgs, flake-utils }:
    flake-utils.lib.eachDefaultSystem (system:
      let
        pkgs = nixpkgs.legacyPackages.${system};
        isLinux = pkgs.stdenv.isLinux;
        isDarwin = pkgs.stdenv.isDarwin;
      in
      {
        devShells.default = pkgs.mkShell {
          buildInputs = with pkgs; [
            # JavaScript runtime
            bun
            nodejs_22

            # Japanese fonts for PDF
            noto-fonts-cjk-sans
            noto-fonts-cjk-serif

            # Development tools
            git
          ] ++ pkgs.lib.optionals isLinux [
            # Chromium is only available on Linux via Nixpkgs
            chromium
          ];

          shellHook = ''
            echo "🎨 Marp Slide Development Environment"
            echo ""
            echo "Available commands:"
            echo "  bun install     - Install dependencies"
            echo "  bun run dev     - Start preview server"
            echo "  bun run build   - Generate PDFs"
            echo "  bun run watch   - Watch mode for PDF generation"
            echo ""
          '' + (if isLinux then ''
            # Set Chromium path for Marp CLI (Linux)
            export CHROME_PATH="${pkgs.chromium}/bin/chromium"
            export PUPPETEER_EXECUTABLE_PATH="${pkgs.chromium}/bin/chromium"
          '' else if isDarwin then ''
            # macOS: Use system Chrome or Chromium
            # Marp CLI will auto-detect Chrome at standard locations:
            #   /Applications/Google Chrome.app
            #   /Applications/Chromium.app
            if [ -d "/Applications/Google Chrome.app" ]; then
              export CHROME_PATH="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
              export PUPPETEER_EXECUTABLE_PATH="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
              echo "📍 Using Google Chrome from /Applications"
            elif [ -d "/Applications/Chromium.app" ]; then
              export CHROME_PATH="/Applications/Chromium.app/Contents/MacOS/Chromium"
              export PUPPETEER_EXECUTABLE_PATH="/Applications/Chromium.app/Contents/MacOS/Chromium"
              echo "📍 Using Chromium from /Applications"
            else
              echo "⚠️  Warning: Chrome/Chromium not found in /Applications"
              echo "   PDF generation requires Chrome or Chromium."
              echo "   Please install Google Chrome or set CHROME_PATH manually."
            fi
          '' else "");
        };
      }
    );
}

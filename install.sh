#!/bin/zsh
set -e

DOTFILES_DIR="$(cd "$(dirname "$0")" && pwd)"

# Homebrew
if ! command -v brew &>/dev/null; then
  /bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"
fi

brew bundle --file="$DOTFILES_DIR/Brewfile"

# symlink
files=(.zshrc .zshenv .zprofile .gitconfig .vimrc .tmux.conf)
for file in "${files[@]}"; do
  src="$DOTFILES_DIR/$file"
  dst="$HOME/$file"
  if [ -f "$src" ]; then
    [ -e "$dst" ] && mv "$dst" "$dst.bak"
    ln -sf "$src" "$dst"
    echo "linked: $file"
  fi
done

# ssh config
mkdir -p "$HOME/.ssh"
ssh_src="$DOTFILES_DIR/.ssh/config"
ssh_dst="$HOME/.ssh/config"
if [ -f "$ssh_src" ]; then
  [ -e "$ssh_dst" ] && mv "$ssh_dst" "$ssh_dst.bak"
  ln -sf "$ssh_src" "$ssh_dst"
  chmod 600 "$ssh_dst"
  echo "linked: .ssh/config"
fi

# starship config
mkdir -p "$HOME/.config"
starship_src="$DOTFILES_DIR/.config/starship.toml"
starship_dst="$HOME/.config/starship.toml"
if [ -f "$starship_src" ]; then
  [ -e "$starship_dst" ] && mv "$starship_dst" "$starship_dst.bak"
  ln -sf "$starship_src" "$starship_dst"
  echo "linked: .config/starship.toml"
fi

# extensions
if [ -f "$DOTFILES_DIR/extensions.txt" ]; then
  while IFS= read -r ext; do
    [ -z "$ext" ] && continue
    /Applications/Cursor.app/Contents/Resources/app/bin/cursor --install-extension "$ext" 2>/dev/null && echo "cursor: $ext" || true
    /Applications/Kiro.app/Contents/Resources/app/bin/code --install-extension "$ext" 2>/dev/null && echo "kiro: $ext" || true
  done < "$DOTFILES_DIR/extensions.txt"
fi

echo "완료"


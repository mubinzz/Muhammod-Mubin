Small WebP copies of the photos in projects/, Certificates/ and the site root,
used on the cards so pages load fast. The full-size originals still open in
the photo viewer.

The site looks for thumbs/<same folder>/<same name>.webp. If a thumbnail is
missing (for example a newly added photo), the original file is shown instead,
so nothing breaks; the page just loads a little slower until a thumbnail exists.

thumbs/orbit/ holds even smaller copies (360x476, already cropped to the card
shape) used only by the spinning project cards on the home page. If you add a
project photo, the cards fall back to the normal thumbnail until one exists.

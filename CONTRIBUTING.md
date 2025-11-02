# Contributing to MedStaff India

First off, thank you for considering contributing to MedStaff India! It's people like you that make this project better.

## How Can I Contribute?

### Reporting Bugs

Before creating bug reports, please check the existing issues to avoid duplicates. When you create a bug report, include as many details as possible:

- **Use a clear and descriptive title**
- **Describe the exact steps to reproduce the problem**
- **Provide specific examples**
- **Describe the behavior you observed and what you expected**
- **Include screenshots if possible**
- **Note your browser and operating system**

### Suggesting Enhancements

Enhancement suggestions are tracked as GitHub issues. When creating an enhancement suggestion:

- **Use a clear and descriptive title**
- **Provide a detailed description of the suggested enhancement**
- **Explain why this enhancement would be useful**
- **List some examples of how it would work**

### Pull Requests

1. Fork the repository
2. Create a new branch (`git checkout -b feature/amazing-feature`)
3. Make your changes
4. Test your changes thoroughly
5. Commit your changes (`git commit -m 'Add some amazing feature'`)
6. Push to the branch (`git push origin feature/amazing-feature`)
7. Open a Pull Request

### Code Style Guidelines

#### HTML
- Use semantic HTML5 elements
- Maintain proper indentation (2 spaces)
- Include alt text for images
- Use meaningful class names
- Keep accessibility in mind

#### CSS
- Follow the existing CSS variable structure
- Use CSS custom properties for colors
- Maintain consistency with the existing design
- Write mobile-first responsive code
- Comment complex CSS

#### JavaScript
- Use modern ES6+ syntax
- Write clear, descriptive variable names
- Add comments for complex logic
- Keep functions small and focused
- Handle errors appropriately

### Commit Message Guidelines

- Use the present tense ("Add feature" not "Added feature")
- Use the imperative mood ("Move cursor to..." not "Moves cursor to...")
- Limit the first line to 72 characters
- Reference issues and pull requests when relevant

Examples:
```
Add contact form validation
Fix mobile menu toggle bug
Update README with deployment instructions
```

## Development Setup

1. Clone the repository
```bash
git clone https://github.com/yourusername/medstaffindia.git
cd medstaffindia
```

2. Open the project in your preferred code editor

3. Start a local server
```bash
python -m http.server 8000
# or
npx http-server -p 8000
```

4. Open http://localhost:8000 in your browser

## Testing

Before submitting a pull request:

1. **Test on multiple browsers**
   - Chrome
   - Firefox
   - Safari
   - Edge

2. **Test on different screen sizes**
   - Mobile (320px - 480px)
   - Tablet (768px - 1024px)
   - Desktop (1200px+)

3. **Test all interactive features**
   - Navigation menu
   - Contact form
   - Smooth scrolling
   - Animations

4. **Check for console errors**
   - Open browser DevTools
   - Look for JavaScript errors
   - Check network requests

## Project Structure

```
medstaffindia/
│
├── index.html              # Main HTML file
├── styles.css              # All CSS styles
├── script.js               # JavaScript functionality
├── config.example.js       # Configuration template
├── supabase-setup.md       # Backend setup guide
├── README.md               # Project documentation
├── CONTRIBUTING.md         # This file
├── LICENSE                 # License information
├── robots.txt              # SEO robots file
├── sitemap.xml             # SEO sitemap
└── .gitignore             # Git ignore rules
```

## Areas for Contribution

Here are some areas where we'd love your help:

### High Priority
- [ ] Accessibility improvements (ARIA labels, keyboard navigation)
- [ ] Performance optimizations
- [ ] Cross-browser compatibility fixes
- [ ] Mobile UX enhancements

### Medium Priority
- [ ] Additional animations and micro-interactions
- [ ] Image optimization and lazy loading
- [ ] Form validation improvements
- [ ] SEO enhancements

### Nice to Have
- [ ] Dark mode toggle
- [ ] Multi-language support
- [ ] Job application system
- [ ] Admin dashboard
- [ ] Blog section
- [ ] Live chat integration

## Questions?

Feel free to reach out if you have questions:
- Open an issue
- Email: contact@medstaffindia.com

## Code of Conduct

### Our Pledge

We pledge to make participation in our project a harassment-free experience for everyone, regardless of age, body size, disability, ethnicity, gender identity and expression, level of experience, nationality, personal appearance, race, religion, or sexual identity and orientation.

### Our Standards

**Positive behavior includes:**
- Using welcoming and inclusive language
- Being respectful of differing viewpoints
- Gracefully accepting constructive criticism
- Focusing on what is best for the community

**Unacceptable behavior includes:**
- Trolling, insulting comments, and personal attacks
- Public or private harassment
- Publishing others' private information without permission
- Other conduct which could reasonably be considered inappropriate

## Recognition

Contributors will be recognized in our README.md file and release notes.

## License

By contributing, you agree that your contributions will be licensed under the MIT License.

---

Thank you for contributing to MedStaff India! 🎉



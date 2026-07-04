import org.apache.pdfbox.pdmodel.PDDocument;
import org.apache.pdfbox.pdmodel.PDPage;
import org.apache.pdfbox.pdmodel.PDPageContentStream;
import org.apache.pdfbox.pdmodel.font.PDType1Font;

public class CreateSamplePdf {
    public static void main(String[] args) {
        try {
            PDDocument document = new PDDocument();
            PDPage page = new PDPage();
            document.addPage(page);

            PDPageContentStream contentStream = new PDPageContentStream(document, page);
            contentStream.beginText();
            
            // Header
            contentStream.setFont(PDType1Font.HELVETICA_BOLD, 14);
            contentStream.newLineAtOffset(50, 750);
            contentStream.showText("Tejas Student Resume - Software Engineer Target");
            
            contentStream.setFont(PDType1Font.HELVETICA, 10);
            contentStream.newLineAtOffset(0, -20);
            contentStream.showText("Email: tejas@student.edu");
            
            // Education
            contentStream.setFont(PDType1Font.HELVETICA_BOLD, 12);
            contentStream.newLineAtOffset(0, -40);
            contentStream.showText("Education");
            contentStream.setFont(PDType1Font.HELVETICA, 10);
            contentStream.newLineAtOffset(0, -20);
            contentStream.showText("Bachelor of Science in Computer Science, State University. Data Structures, Algorithms coursework.");
            
            // Experience
            contentStream.setFont(PDType1Font.HELVETICA_BOLD, 12);
            contentStream.newLineAtOffset(0, -40);
            contentStream.showText("Experience");
            contentStream.setFont(PDType1Font.HELVETICA, 10);
            contentStream.newLineAtOffset(0, -20);
            contentStream.showText("Software Intern at Tech Corp. Developed web applications. Built APIs, optimized databases.");
            
            // Projects
            contentStream.setFont(PDType1Font.HELVETICA_BOLD, 12);
            contentStream.newLineAtOffset(0, -40);
            contentStream.showText("Projects");
            contentStream.setFont(PDType1Font.HELVETICA, 10);
            contentStream.newLineAtOffset(0, -20);
            contentStream.showText("Web app built on Spring Boot, MySQL. Deployed portfolio to github.com. Source code on GitHub.");
            
            // Skills
            contentStream.setFont(PDType1Font.HELVETICA_BOLD, 12);
            contentStream.newLineAtOffset(0, -40);
            contentStream.showText("Skills");
            contentStream.setFont(PDType1Font.HELVETICA, 10);
            contentStream.newLineAtOffset(0, -20);
            contentStream.showText("Java, Python, SQL, Git, React, Docker, JavaScript, HTML5, CSS3.");
            
            // Certs
            contentStream.setFont(PDType1Font.HELVETICA_BOLD, 12);
            contentStream.newLineAtOffset(0, -40);
            contentStream.showText("Certifications");
            contentStream.setFont(PDType1Font.HELVETICA, 10);
            contentStream.newLineAtOffset(0, -20);
            contentStream.showText("Certified Java Developer, Coursera Bootcamp training.");
            
            contentStream.endText();
            contentStream.close();

            document.save("sample_resume.pdf");
            document.close();
            System.out.println("SUCCESS: PDF created!");
        } catch (Exception e) {
            e.printStackTrace();
        }
    }
}

// pdf-generator.js - South African Rand version
document.addEventListener('DOMContentLoaded', function() {
    const downloadButton = document.getElementById('download-quote');
    
    downloadButton.addEventListener('click', generatePDF);
    
    // Format ZAR currency
    function formatZAR(amount) {
        return new Intl.NumberFormat('en-ZA', {
            style: 'currency',
            currency: 'ZAR',
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
        }).format(amount);
    }
    
    function generatePDF() {
        // Get current values
        const age = document.getElementById('age').value;
        const carValue = document.getElementById('carValue').value;
        const hasLicense = document.getElementById('license-yes').classList.contains('active');
        const coverage = document.getElementById('coverage').value;
        const claims = document.getElementById('claims').value;
        const premium = document.getElementById('premium-amount').textContent;
        const annualPremium = document.getElementById('annual-amount').textContent;
        
        // Format coverage level for display
        function formatCoverageLevel(level) {
            const levels = {
                'third-party': 'Third Party Only',
                'comprehensive': 'Comprehensive',
                'premium': 'Premium Comprehensive'
            };
            return levels[level] || level;
        }
        
        // Format claims for display
        function formatClaims(claims) {
            const claimsText = {
                '0': '0 claims',
                '1': '1 claim',
                '2': '2 claims',
                '3': '3 or more claims'
            };
            return claimsText[claims] || claims;
        }
        
        // Create a new jsPDF instance
        const { jsPDF } = window.jspdf;
        const doc = new jsPDF();
        
        // Add logo and header with SA colors
        doc.setFontSize(24);
        doc.setTextColor(0, 119, 73); // SA green
        doc.text('InsureSA', 20, 30);
        
        doc.setFontSize(10);
        doc.setTextColor(128, 128, 128);
        doc.text('Registered Financial Services Provider (FSP 12345)', 20, 37);
        
        doc.setFontSize(12);
        doc.text('Insurance Premium Quote', 20, 45);
        
        // Add a line with SA colors
        doc.setDrawColor(0, 119, 73);
        doc.setLineWidth(0.5);
        doc.line(20, 50, 190, 50);
        
        // Quote info
        doc.setFontSize(10);
        doc.setTextColor(0, 0, 0);
        doc.text(`Quote Date: ${new Date().toLocaleDateString('en-ZA')}`, 20, 60);
        doc.text(`Quote ID: INS-${Date.now().toString().slice(-8)}`, 20, 67);
        doc.text(`Valid Until: ${getValidUntilDate()}`, 20, 74);
        
        // Customer information section
        doc.setFontSize(14);
        doc.setTextColor(0, 119, 73);
        doc.text('Customer Information', 20, 90);
        
        doc.setFontSize(10);
        doc.setTextColor(0, 0, 0);
        doc.text(`Driver's Age: ${age} years`, 20, 100);
        doc.text(`Vehicle Value: ${formatZAR(parseFloat(carValue))}`, 20, 107);
        doc.text(`Driver's License: ${hasLicense ? 'Valid SA License' : 'No Valid License'}`, 20, 114);
        doc.text(`Coverage Level: ${formatCoverageLevel(coverage)}`, 20, 121);
        doc.text(`Claims History: ${formatClaims(claims)}`, 20, 128);
        
        // Premium summary
        doc.setFontSize(14);
        doc.setTextColor(0, 119, 73);
        doc.text('Premium Summary', 20, 145);
        
        // Create a simple table
        const startY = 155;
        doc.setFontSize(12);
        doc.setTextColor(0, 0, 0);
        
        // Table headers
        doc.text('Description', 20, startY);
        doc.text('Amount (ZAR)', 160, startY, { align: 'right' });
        
        // Table rows
        doc.setFontSize(10);
        doc.text('Monthly Premium', 20, startY + 10);
        doc.text(premium, 160, startY + 10, { align: 'right' });
        
        doc.text('Annual Premium (Equivalent)', 20, startY + 18);
        doc.text(annualPremium, 160, startY + 18, { align: 'right' });
        
        // Add a total box with SA green
        doc.setFillColor(224, 255, 240); // Light green
        doc.rect(15, startY + 25, 180, 12, 'F');
        
        doc.setFontSize(11);
        doc.setFont(undefined, 'bold');
        doc.setTextColor(0, 119, 73);
        doc.text('Total Monthly Premium', 20, startY + 33);
        doc.text(premium, 160, startY + 33, { align: 'right' });
        
        // Important notes for South African customers
        doc.setFontSize(10);
        doc.setFont(undefined, 'bold');
        doc.setTextColor(0, 0, 0);
        doc.text('Important Information for South African Policyholders:', 20, startY + 50);
        
        doc.setFontSize(9);
        doc.setFont(undefined, 'normal');
        const notes = [
            '• All amounts are in South African Rand (ZAR)',
            '• Premiums include 15% VAT where applicable',
            '• Short-term Insurance Act, 1998 applies',
            '• Protection of Personal Information Act (POPIA) compliant',
            '• Excess amounts apply as per policy schedule'
        ];
        
        notes.forEach((note, index) => {
            doc.text(note, 25, startY + 60 + (index * 6));
        });
        
        // Footer and disclaimer
        doc.setFontSize(8);
        doc.setFont(undefined, 'normal');
        doc.setTextColor(128, 128, 128);
        const footerY = 270;
        doc.text('This quote is provided by InsureSA Insurance Company.', 20, footerY);
        doc.text('InsureSA is an authorised financial services provider. FSP No: 12345', 20, footerY + 5);
        doc.text('This is an estimate only. Final premium may vary based on additional underwriting factors.', 20, footerY + 10);
        doc.text('Quote valid for 30 days from the date of issue.', 20, footerY + 15);
        doc.text('For questions, call 0860 123 456 or visit www.insuresa.co.za', 20, footerY + 20);
        
        // Add SA flag colors as decorative element
        doc.setFillColor(224, 60, 49); // SA red
        doc.circle(180, 280, 3, 'F');
        doc.setFillColor(255, 184, 28); // SA yellow
        doc.circle(185, 280, 3, 'F');
        doc.setFillColor(0, 119, 73); // SA green
        doc.circle(190, 280, 3, 'F');
        
        // Save the PDF
        doc.save(`InsureSA-Quote-${Date.now().toString().slice(-6)}.pdf`);
        
        // Provide user feedback
        const originalText = downloadButton.innerHTML;
        downloadButton.innerHTML = '<i class="fas fa-check"></i> Quote Downloaded!';
        downloadButton.style.backgroundColor = '#007749';
        
        setTimeout(() => {
            downloadButton.innerHTML = originalText;
            downloadButton.style.backgroundColor = '';
        }, 2000);
    }
    
    // Helper function to get valid until date (30 days from now)
    function getValidUntilDate() {
        const date = new Date();
        date.setDate(date.getDate() + 30);
        return date.toLocaleDateString('en-ZA');
    }
});
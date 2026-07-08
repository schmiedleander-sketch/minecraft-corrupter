namespace MinecraftCorrupter;

partial class WarningForm
{
    private System.ComponentModel.IContainer components = null;

    protected override void Dispose(bool disposing)
    {
        if (disposing && (components != null))
        {
            components.Dispose();
        }
        base.Dispose(disposing);
    }

    private void InitializeComponent()
    {
        this.lblWarning = new System.Windows.Forms.Label();
        this.btnAccept = new System.Windows.Forms.Button();
        this.SuspendLayout();

        // lblWarning
        this.lblWarning.Dock = System.Windows.Forms.DockStyle.Top;
        this.lblWarning.Font = new System.Drawing.Font("Segoe UI", 12F, System.Drawing.FontStyle.Bold);
        this.lblWarning.Location = new System.Drawing.Point(0, 0);
        this.lblWarning.Name = "lblWarning";
        this.lblWarning.Size = new System.Drawing.Size(400, 150);
        this.lblWarning.TabIndex = 0;
        this.lblWarning.Text = "WARNING!\n\nDo not use the official Minecraft Launcher with corrupted JARs. It will detect and replace them.\n\nPlease use a launcher like MultiMC or Prism Launcher.";
        this.lblWarning.TextAlign = System.Drawing.ContentAlignment.MiddleCenter;

        // btnAccept
        this.btnAccept.Location = new System.Drawing.Point(150, 160);
        this.btnAccept.Name = "btnAccept";
        this.btnAccept.Size = new System.Drawing.Size(100, 30);
        this.btnAccept.TabIndex = 1;
        this.btnAccept.Text = "I Understand";
        this.btnAccept.UseVisualStyleBackColor = true;
        this.btnAccept.Click += new System.EventHandler(this.btnAccept_Click);

        // WarningForm
        this.AutoScaleDimensions = new System.Drawing.SizeF(7F, 15F);
        this.AutoScaleMode = System.Windows.Forms.AutoScaleMode.Font;
        this.ClientSize = new System.Drawing.Size(400, 210);
        this.Controls.Add(this.btnAccept);
        this.Controls.Add(this.lblWarning);
        this.FormBorderStyle = System.Windows.Forms.FormBorderStyle.FixedDialog;
        this.MaximizeBox = false;
        this.MinimizeBox = false;
        this.Name = "WarningForm";
        this.StartPosition = System.Windows.Forms.FormStartPosition.CenterScreen;
        this.Text = "Safety Warning";
        this.ResumeLayout(false);
    }

    private System.Windows.Forms.Label lblWarning;
    private System.Windows.Forms.Button btnAccept;
}

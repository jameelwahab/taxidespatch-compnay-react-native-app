createPdfFile = async () => {
  await this.setState({
    pdfHtml: `<html> 
              <div style="background:'#fff'; padding: 20px">
              <div style="display:flex;justify-content: space-between" >
              <img src="${logo}" style="width:300;height:auto"  />
              <h3 style="font-family: sans-serif" >${moment(
                this.state.goalCompletionDate,
                'YYYY-MM-DD hh:mm:ss',
              ).format('DD MMM YYYY')}</h3>
              </div>
              <div>
              <h1 style="font-family: sans-serif;color: ${
                colors.golden
              };text-align: center;" >Goal Statement</h1>
              </div>
             `,
  });

  this.state.allQuestionsArray.map(async (x, i) => {
    var questionNumber = i + 1;
    const obj = `
              <div style="margin-top:30px" >
              <span style="color:${colors.black};font-family: sans-serif;">Q ${questionNumber}: ${x.question}
  </span>
              <span style="color:${colors.black};font-family: sans-serif">Ans : ${x.answer}</span>
              </div>
              `;
    await this.setState({pdfHtml: this.state.pdfHtml + obj});

    if (i == this.state.allQuestionsArray.length - 1) {
      console.log(i, 'this.state.pdfHtml');
      console.log(
        this.state.allQuestionsArray.indexOf(x),
        'this.state.pdfHtml',
      );
      await this.setState({
        pdfHtml:
          this.state.pdfHtml +
          `</div>
                  </html>`,
      });
      console.log(this.state.pdfHtml, 'this.state.pdfHtml');
    }
  });

  let options = {
    html: this.state.pdfHtml,
    fileName: 'Goal Statement',
    directory: 'Documents',
  };

  let file = await RNHTMLtoPDF.convert(options);

  if (Platform.OS === 'android') {
    try {
      let res = await RNFetchBlob.MediaCollection.copyToMediaStore(
        {
          name: options.fileName + '.pdf', // name of the file
          parentFolder: 'Dynamite LifeStyle',
          mimeType: 'application/pdf', // MIME type of the file
        },
        'Download', // Media Collection to store the file in ("Audio" | "Image" | "Video" | "Download")
        file.filePath, // Path to the file being copied in the apps own storage
      );
      console.log(res, 'android success copy');
    } catch (e) {
      console.log(e, 'android error copy');
    }
  }
  console.log(file, 'file after conversion');

  await AsyncStorage.setItem(
    'goalStatementFilePath',
    JSON.stringify(file.filePath),
  );
  this.setState({downloadButtonText: 'View File'});

  const path = FileViewer.open(file.filePath) // absolute-path-to-my-local-file.
    .then(() => {
      // success
    })
    .catch(error => {
      console.log(error, 'error downloading the file');
      // error
    });
};
